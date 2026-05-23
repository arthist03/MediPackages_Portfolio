import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Check, Crown, Zap, Shield, Sparkles, LogOut, Loader2, X, AlertCircle, ScanLine, Brain, Flame, FileText, HeadphonesIcon, Calendar, Receipt, ExternalLink, CreditCard, ChevronRight, History, Mail } from 'lucide-react';
import {
  signInWithGoogle,
  signInWithEmail,
  signOut,
  onAuthChange,
  getUserSubscription,
  handleRedirectResult,
  setActiveSession,
  watchActiveSession,
} from '../lib/firebase';
import { createSubscription, openCheckout, cancelSubscription, fetchSubscriptionDetails } from '../lib/razorpay';
import type { User } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import SEO from '../lib/SEO';

interface SubStatus {
  plan: string; status: string; endDate: Date | null;
  trialEndDate: Date | null; grantedBy: string | null;
  razorpaySubscriptionId: string | null; isPro: boolean;
}

const features = [
  { icon: Brain,    name: 'AI Smart Search',       free: '10K tokens/day', pro: '50K tokens/day' },
  { icon: ScanLine, name: 'OCR Document Scanner',   free: false,            pro: true },
  { icon: History,  name: 'Direct Package Match from History', free: false, pro: true },
  { icon: Flame,    name: 'Streak Bonus Tokens',    free: false,            pro: '+5K per streak' },
  { icon: FileText, name: 'PDF Export',              free: false,            pro: true },
  { icon: Check,    name: 'Unlimited Search & Cart', free: true,             pro: true },
  { icon: HeadphonesIcon, name: 'Priority Support',  free: false,            pro: true },
];

const fadeUp = (i: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] as any },
});

export default function Subscribe() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [sub, setSub] = useState<SubStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ t: 'ok' | 'err' | 'info'; text: string } | null>(null);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [emailMode, setEmailMode] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [sessionConflict, setSessionConflict] = useState(false);
  const [subDetails, setSubDetails] = useState<any>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [verifyCountdown, setVerifyCountdown] = useState(0);

  useEffect(() => {
    let unsubAuth = () => {};
    let unsubSession = () => {};

    handleRedirectResult()
      .then((cred) => {
        if (cred) {
          setMsg({ t: 'ok', text: 'Successfully logged in!' });
          setShowLogin(false);
        }
      })
      .catch((e: any) => {
        if (e.code !== 'auth/redirect-cancelled-by-user') {
          setMsg({ t: 'err', text: e.message });
        }
      })
      .finally(() => {
        unsubAuth = onAuthChange(async u => {
          setUser(u);
          if (u) {
            try {
              setSub(await getUserSubscription(u.uid));
              loadDetails(u.uid);
              await setActiveSession(u.uid);
              unsubSession();
              unsubSession = watchActiveSession(u.uid, setSessionConflict);
            } catch (e: any) {
              console.error('Subscribe: failed to load user data', e);
              setSub(null);
            }
          } else {
            setSub(null);
            setSessionConflict(false);
            unsubSession();
          }
          setLoading(false);
        });
      });

    return () => {
      unsubAuth();
      unsubSession();
    };
  }, []);

  const refresh = async () => {
    if (user) {
      setSub(await getUserSubscription(user.uid));
      loadDetails(user.uid);
    }
  };

  const loadDetails = async (uid: string) => {
    setDetailsLoading(true);
    try {
      const data = await fetchSubscriptionDetails(uid);
      setSubDetails(data);
      if (data?.synced) {
        setSub(await getUserSubscription(uid));
      }
    } catch { setSubDetails(null); }
    finally { setDetailsLoading(false); }
  };

  const doGoogle = async () => { setBusy(true); setMsg(null); try { await signInWithGoogle(); } catch (e: any) { setMsg({ t: 'err', text: e.message }); } finally { setBusy(false); } };

  const doEmail = async (ev: React.FormEvent) => {
    ev.preventDefault(); setBusy(true); setMsg(null);
    try { await signInWithEmail(email, pass); } catch (e: any) { setMsg({ t: 'err', text: e.message }); } finally { setBusy(false); }
  };

  const doSubscribe = async () => {
    if (!user) return; setBusy(true); setMsg(null);
    if (sub?.isPro) {
      await refresh();
      setBusy(false);
      return;
    }
    try {
      const { subscriptionId, razorpayKeyId } = await createSubscription(user.uid, user.email || '', user.displayName || '');
      await openCheckout({
        subscriptionId, razorpayKeyId, userEmail: user.email || '', userName: user.displayName || '',
        onSuccess: async () => { 
          setMsg(null);
          setBusy(true);
          setVerifying(true);
          setVerifyCountdown(10);
          
          const int = setInterval(() => {
            setVerifyCountdown(c => c > 0 ? c - 1 : 0);
          }, 1000);
          
          setTimeout(async () => { 
            clearInterval(int);
            await refresh(); 
            setVerifying(false);
            setBusy(false); 
          }, 10000); 
        },
        onDismiss: () => setBusy(false),
      });
    } catch (e: any) { setMsg({ t: 'err', text: e.message }); setBusy(false); }
  };

  const doCancel = async () => {
    if (!user) return; setBusy(true); setCancelOpen(false);
    try { await cancelSubscription(user.uid); setMsg({ t: 'info', text: 'Cancelled. You keep access until the period ends.' }); await refresh(); }
    catch (e: any) { setMsg({ t: 'err', text: e.message }); } finally { setBusy(false); }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center pt-28"><Loader2 className="w-8 h-8 animate-spin text-oceanic" /></div>;

  return (
    <PageTransition>
      <SEO 
        title="Pro Subscription | MediPackages"
        description="Upgrade to MediPackages Pro for unlimited AI searches, OCR extraction, and advanced features for PMJAY & MAA Yojana."
      />
      <div className="min-h-screen pt-28 pb-20 mesh-bg relative overflow-hidden">
        
        {/* Floating background orbs */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-oceanic/10 rounded-full blur-3xl animate-blob" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-electric/10 rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }} />

        <div className="max-w-5xl mx-auto px-4 relative z-10">

          {/* ── Hero ── */}
          <motion.div {...fadeUp(0)} className="text-center mb-16">
            <span className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 to-amber-50 px-5 py-2 rounded-full mb-6 text-sm font-bold text-amber-700 shadow-sm border border-amber-200/60 ring-1 ring-amber-400/20">
              <Crown className="w-4 h-4 text-amber-500" /> {sub?.isPro ? 'Pro Dashboard' : 'MediPackages Pro'}
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight mb-5">
              {sub?.isPro ? (
                <>Your Premium <span className="text-gradient">Access</span></>
              ) : (
                <>Simple pricing,<br className="hidden sm:block" /> <span className="text-gradient">powerful features.</span></>
              )}
            </h1>
            <p className="text-lg text-slate-600 max-w-xl mx-auto font-medium">
              {sub?.isPro ? (
                <>Manage your subscription, billing details, and invoices securely below.</>
              ) : (
                <>Scale your hospital's efficiency for PMJAY &amp; Maa Yojana — starting at just <strong className="text-slate-900">₹99/month</strong>.</>
              )}
            </p>
          </motion.div>

          {/* ── Message Banner ── */}
          {msg && (
            <motion.div initial={{ opacity: 0, y: -8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`max-w-xl mx-auto mb-10 p-4 rounded-2xl border text-sm font-semibold flex items-center gap-3 shadow-lg ${msg.t === 'ok' ? 'bg-emerald-50 border-emerald-200 text-emerald-700 shadow-emerald-500/10' : msg.t === 'err' ? 'bg-red-50 border-red-200 text-red-700 shadow-red-500/10' : 'bg-blue-50 border-blue-200 text-blue-700 shadow-blue-500/10'}`}>
              {msg.t === 'err' ? <AlertCircle className="w-5 h-5 shrink-0" /> : <Sparkles className="w-5 h-5 shrink-0" />}
              <span className="flex-1">{msg.text}</span>
              <button onClick={() => setMsg(null)} className="hover:bg-black/5 p-1 rounded-full transition-colors"><X className="w-4 h-4" /></button>
            </motion.div>
          )}

          {sessionConflict && (
            <motion.div {...fadeUp(0)} className="w-full max-w-2xl mx-auto bg-red-500/10 border border-red-500/20 rounded-2xl p-5 flex gap-4 items-start backdrop-blur-xl mb-10 shadow-xl shadow-red-500/5">
              <div className="bg-red-500/20 p-2 rounded-full">
                <AlertCircle className="w-6 h-6 text-red-600 shrink-0" />
              </div>
              <div>
                <h3 className="text-red-700 font-bold text-lg">Account in use on another device</h3>
                <p className="text-red-600/90 text-sm mt-1 leading-relaxed">Smart Search is disabled. Please ensure you are only logged in on one device at a time to use premium features. This protects your account from unauthorized sharing.</p>
              </div>
            </motion.div>
          )}

          {/* ── Plan Cards ── */}
          {!sub?.isPro && (
            <div className="grid md:grid-cols-3 gap-6 mb-20 max-w-6xl mx-auto">
              {/* Free */}
            <motion.div {...fadeUp(1)} className="glass-panel rounded-[2rem] p-8 flex flex-col relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Shield className="w-32 h-32 text-slate-800" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Basic</h3>
              <p className="text-slate-500 text-sm mb-6 font-medium">For occasional searches</p>
              <div className="flex items-end gap-1 mb-8">
                <p className="text-5xl font-extrabold text-slate-900 tracking-tight">₹0</p>
                <span className="text-slate-400 font-medium mb-1">/mo</span>
              </div>
              <ul className="space-y-4 flex-1">
                {features.map((f, i) => {
                  const Icon = f.icon;
                  const has = !!f.free;
                  return (
                    <motion.li key={f.name} {...fadeUp(i * 0.5 + 2)} className="flex items-center gap-4 text-sm font-medium">
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${has ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                        {has ? <Check className="w-4 h-4 stroke-[3]" /> : <X className="w-4 h-4 stroke-[3]" />}
                      </span>
                      <span className={has ? 'text-slate-700' : 'text-slate-400'}>
                        {f.name}
                        {typeof f.free === 'string' && <span className="block text-slate-400 mt-0.5 text-xs font-normal">Limits: {f.free}</span>}
                      </span>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>

            {/* Pro */}
            <motion.div {...fadeUp(2)} className="relative bg-gradient-to-br from-oceanic via-blue-700 to-indigo-800 rounded-[2rem] p-8 text-white shadow-[0_20px_50px_-12px_rgba(0,82,212,0.4)] flex flex-col group hover:scale-[1.02] transition-transform duration-300 mt-4 md:mt-0">
              {/* Shimmer effect overlay */}
              <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
              </div>
              
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 text-xs font-extrabold px-5 py-1.5 rounded-full tracking-wider shadow-[0_4px_20px_rgba(245,158,11,0.4)] border border-amber-300 uppercase flex items-center gap-1.5 z-10">
                <Sparkles className="w-3.5 h-3.5" /> Recommended
              </div>
              
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  Pro <Crown className="w-5 h-5 text-amber-400" />
                </h3>
                <p className="text-blue-200 text-sm mb-6 font-medium">Full AI power unlocked</p>
                <div className="flex items-end gap-1 mb-2">
                  <p className="text-5xl font-extrabold text-white tracking-tight">₹99</p>
                  <span className="text-blue-200 font-medium mb-1">/mo</span>
                </div>
                <p className="text-amber-300 text-xs mb-8 font-bold tracking-wide uppercase">★ 2-day free trial included</p>
                
                <ul className="space-y-4 flex-1 mb-8">
                  {features.map((f, i) => {
                    const Icon = f.icon;
                    return (
                      <motion.li key={f.name} {...fadeUp(i * 0.5 + 2.5)} className="flex items-center gap-4 text-sm font-medium">
                        <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0 border border-white/10 shadow-inner">
                          <Icon className="w-4 h-4 text-emerald-300" />
                        </span>
                        <span className="text-white">
                          {f.name}
                          {typeof f.pro === 'string' && <span className="block text-blue-200 mt-0.5 text-xs font-normal">Limits: {f.pro}</span>}
                        </span>
                      </motion.li>
                    );
                  })}
                </ul>

                {/* Subscribe CTA */}
                {sub?.isPro ? (
                  <div className="mt-auto text-center text-sm font-bold text-emerald-300 bg-emerald-900/30 py-4 rounded-xl border border-emerald-500/20 backdrop-blur-sm">
                    ✅ Active Plan
                  </div>
                ) : (
                  <button onClick={() => user ? doSubscribe() : setShowLogin(true)} disabled={busy}
                    className="mt-auto w-full bg-white text-oceanic font-bold py-4 rounded-xl text-sm hover:bg-slate-50 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(255,255,255,0.2)]">
                    {busy ? <><Loader2 className="w-5 h-5 animate-spin" /> Processing Securely…</> : <><Zap className="w-5 h-5 text-amber-500 fill-amber-500" /> Start 2-Day Free Trial</>}
                  </button>
                )}
              </div>
            </motion.div>

            {/* Custom / Enterprise */}
            <motion.div {...fadeUp(3)} className="relative bg-slate-900 rounded-[2rem] p-8 flex flex-col group hover:scale-[1.02] transition-transform duration-300 shadow-2xl border-t-[6px] border-t-orange-500 border-b-[6px] border-b-green-600">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Shield className="w-32 h-32 text-slate-100" />
              </div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                Make In India <Sparkles className="w-4 h-4 text-orange-400" />
              </h3>
              <p className="text-slate-400 text-sm mb-6 font-medium">For true enterprise scale</p>
              <div className="flex items-end gap-1 mb-8">
                <p className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-green-400 tracking-tight">Custom</p>
              </div>
              <ul className="space-y-4 flex-1 mb-8">
                <motion.li {...fadeUp(3.5)} className="flex items-center gap-4 text-sm font-medium">
                  <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 text-orange-400 flex items-center justify-center shrink-0 shadow-inner">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                  <span className="text-slate-200">Add specific needed packages for your hospital</span>
                </motion.li>
                <motion.li {...fadeUp(4)} className="flex items-center gap-4 text-sm font-medium">
                  <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 text-green-400 flex items-center justify-center shrink-0 shadow-inner">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                  <span className="text-slate-200">Custom API Integrations</span>
                </motion.li>
                <motion.li {...fadeUp(4.5)} className="flex items-center gap-4 text-sm font-medium">
                  <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 text-orange-400 flex items-center justify-center shrink-0 shadow-inner">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                  <span className="text-slate-200">Unlimited Team Seats</span>
                </motion.li>
                <motion.li {...fadeUp(5)} className="flex items-center gap-4 text-sm font-medium">
                  <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 text-green-400 flex items-center justify-center shrink-0 shadow-inner">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                  <span className="text-slate-200">Dedicated Account Manager</span>
                </motion.li>
                <motion.li {...fadeUp(5.5)} className="flex items-center gap-4 text-sm font-medium">
                  <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 text-orange-400 flex items-center justify-center shrink-0 shadow-inner">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                  <span className="text-slate-200">White-label Options & Custom SLA</span>
                </motion.li>
              </ul>

              <button onClick={() => navigate('/contact?message=I%20am%20interested%20in%20a%20Custom%20Enterprise%20plan%20for%20my%20hospital.')}
                className="mt-auto w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold py-4 rounded-xl text-sm hover:from-orange-600 hover:to-orange-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(249,115,22,0.3)]">
                <Mail className="w-4 h-4" /> Contact Us
              </button>
            </motion.div>
          </div>
          )}

          {/* ── Payment Verifying Overlay ── */}
          {verifying && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-panel rounded-3xl shadow-2xl p-10 max-w-md w-full text-center border-white/80">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full flex items-center justify-center mb-8 relative shadow-inner border border-blue-100">
                  <div className="absolute inset-0 border-4 border-oceanic rounded-full border-t-transparent animate-spin"></div>
                  <div className="absolute inset-2 border-4 border-electric rounded-full border-b-transparent animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
                  <Shield className="w-10 h-10 text-oceanic animate-pulse" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-3">Securing Payment</h3>
                <p className="text-slate-600 mb-8 text-sm font-medium leading-relaxed">
                  Your money is safe! Please don't close this window. We are securely activating your premium AI features.
                </p>
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 shadow-inner">
                  <div className="text-5xl font-black text-oceanic mb-1">{verifyCountdown}s</div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Estimated Time</div>
                </div>
              </motion.div>
            </div>
          )}

          {/* ── Active Subscription Card ── */}
          {user && sub?.isPro && (
            <motion.div {...fadeUp(3)} className="max-w-3xl mx-auto mb-16 space-y-6">
              {/* Main Status Card */}
              <div className="bg-gradient-to-br from-slate-900 to-indigo-950 rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden border border-slate-700/50">
                <div className="absolute top-0 right-0 w-64 h-64 bg-oceanic/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/20 border border-amber-300/50">
                      <Crown className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300">You're Pro! 🎉</h2>
                      <p className="text-indigo-200 font-medium text-sm flex items-center gap-1.5 mt-0.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Your subscription is active
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                    {[
                      ['Plan Tier', sub.plan === 'trial' ? 'Trial Access' : 'Pro Monthly'],
                      ['Status', sub.status === 'cancelled' ? '⚠️ Cancelled' : '✅ Active'],
                      [sub.plan === 'trial' ? 'Trial Ends' : 'Renews On', sub.endDate ? sub.endDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'],
                      ['AI Tokens', '50,000 / Day'],
                      ['Next Charge', subDetails?.subscription?.chargeAt ? new Date(subDetails.subscription.chargeAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'],
                      ['Amount', `₹${subDetails?.subscription?.amount || 99} / mo`],
                    ].map(([l, v]) => (
                      <div key={l} className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-colors">
                        <p className="text-indigo-300 text-xs font-bold mb-1 uppercase tracking-wider">{l}</p>
                        <p className="font-bold text-white text-base capitalize">{v}</p>
                      </div>
                    ))}
                  </div>

                  {/* Subscription ID */}
                  {subDetails?.subscription?.id && (
                    <div className="bg-black/20 rounded-xl px-4 py-3 mb-6 flex items-center gap-3 border border-white/5 backdrop-blur-sm">
                      <CreditCard className="w-5 h-5 text-indigo-300 shrink-0" />
                      <p className="text-xs text-indigo-200 font-medium">Subscription ID: <span className="font-mono text-white ml-2 bg-white/10 px-2 py-0.5 rounded-md">{subDetails.subscription.id}</span></p>
                    </div>
                  )}

                  <div className="flex items-center gap-4 flex-wrap pt-2 border-t border-white/10">
                    {sub.status !== 'cancelled' && (sub.grantedBy === 'payment' || sub.grantedBy === 'trial') && (
                      <button onClick={() => setCancelOpen(true)} className="text-sm font-semibold text-red-400 hover:text-red-300 transition-colors bg-red-500/10 px-4 py-2 rounded-lg border border-red-500/20">Cancel subscription</button>
                    )}
                    {sub.status === 'cancelled' && <p className="text-sm font-semibold text-amber-300 bg-amber-500/10 px-4 py-2 rounded-lg border border-amber-500/20">⚠️ Cancelled — active until {sub.endDate?.toLocaleDateString('en-IN')}</p>}
                    {subDetails?.subscription?.shortUrl && (
                      <a href={subDetails.subscription.shortUrl} target="_blank" rel="noreferrer" className="text-sm font-bold text-oceanic bg-white px-4 py-2 rounded-lg hover:bg-slate-100 transition-colors flex items-center gap-2 shadow-lg text-slate-900">
                        Razorpay Portal <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {/* Billing Info Card */}
                {subDetails?.subscription && (
                  <div className="glass-panel rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-indigo-600" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900">Billing Cycle</h3>
                    </div>
                    <div className="space-y-4 text-sm">
                      {[
                        ['Current Period', `${subDetails.subscription.currentStart ? new Date(subDetails.subscription.currentStart).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '—'} to ${subDetails.subscription.currentEnd ? new Date(subDetails.subscription.currentEnd).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '—'}`],
                        ['Payments Made', `${subDetails.subscription.paidCount || 0} of ${subDetails.subscription.totalCount || '∞'} cycles`],
                        ['Razorpay Status', subDetails.subscription.status || '—'],
                      ].map(([l, v]) => (
                        <div key={l} className="flex justify-between items-center py-2 border-b border-slate-100 last:border-0">
                          <span className="text-slate-500 font-medium">{l}</span>
                          <span className="font-bold text-slate-900 capitalize">{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Invoices Card */}
                {subDetails?.invoices && subDetails.invoices.length > 0 && (
                  <div className="glass-panel rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                        <Receipt className="w-5 h-5 text-emerald-600" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900">Payment History</h3>
                    </div>
                    <div className="space-y-3">
                      {subDetails.invoices.slice(0, 3).map((inv: any) => (
                        <div key={inv.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors">
                          <div>
                            <p className="text-sm font-bold text-slate-900">₹{inv.amount}</p>
                            <p className="text-xs text-slate-500 font-medium">{inv.date ? new Date(inv.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                              inv.status === 'paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                            }`}>{inv.status}</span>
                            {inv.shortUrl && (
                              <a href={inv.shortUrl} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-oceanic hover:border-oceanic transition-colors shadow-sm">
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {detailsLoading && (
                <div className="text-center py-8 glass-panel rounded-2xl">
                  <Loader2 className="w-6 h-6 animate-spin text-oceanic mx-auto mb-2" />
                  <p className="text-sm font-semibold text-slate-500">Loading billing details securely…</p>
                </div>
              )}
            </motion.div>
          )}

          {/* ── Cancel Confirm Modal ── */}
          {cancelOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
              <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-[2rem] max-w-sm w-full p-8 shadow-2xl border border-slate-100 text-center">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Cancel Subscription?</h3>
                <p className="text-sm text-slate-500 mb-8 font-medium">You will retain full Pro access until your current billing period ends. No further charges will be made.</p>
                <div className="flex gap-3">
                  <button onClick={() => setCancelOpen(false)} className="flex-1 py-3 rounded-xl border-2 border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors">Keep Pro</button>
                  <button onClick={doCancel} disabled={busy} className="flex-1 py-3 rounded-xl bg-red-500 text-white text-sm font-bold hover:bg-red-600 transition-colors disabled:opacity-50 shadow-lg shadow-red-500/20">
                    {busy ? 'Cancelling…' : 'Yes, Cancel'}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* ── Login Modal ── */}
          {showLogin && !user && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
              <motion.div initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="bg-white rounded-[2rem] max-w-md w-full p-8 shadow-2xl border border-slate-100 relative">
                <button onClick={() => { setShowLogin(false); setEmailMode(false); }} className="absolute top-6 right-6 w-8 h-8 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center text-slate-500 transition-colors"><X className="w-4 h-4" /></button>
                
                <div className="w-16 h-16 bg-oceanic/10 rounded-2xl flex items-center justify-center mb-6 border border-oceanic/20">
                  <Shield className="w-8 h-8 text-oceanic" />
                </div>
                
                <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Sign in to subscribe</h2>
                <p className="text-sm text-slate-500 font-medium mb-8">Secure your subscription to your MediPackages account. New users must sign up in the app first.</p>

                <button onClick={doGoogle} disabled={busy}
                  className="w-full flex items-center justify-center gap-3 bg-white border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-xl px-4 py-3.5 text-sm font-bold text-slate-700 transition-all mb-6 disabled:opacity-50 shadow-sm">
                  <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                  Continue with Google
                </button>

                <div className="flex items-center gap-4 mb-6"><div className="flex-1 h-px bg-slate-200" /><span className="text-xs font-bold text-slate-400 uppercase tracking-wider">OR EMAIL</span><div className="flex-1 h-px bg-slate-200" /></div>

                {!emailMode ? (
                  <button onClick={() => setEmailMode(true)} className="w-full text-sm text-oceanic hover:text-electric font-bold py-2 transition-colors">Use email and password</button>
                ) : (
                  <form onSubmit={doEmail} className="space-y-4">
                    <div>
                      <input type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} required
                        className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 text-sm font-medium focus:outline-none focus:border-oceanic focus:ring-4 focus:ring-oceanic/10 transition-all placeholder:text-slate-400" />
                    </div>
                    <div>
                      <input type="password" placeholder="Password" value={pass} onChange={e => setPass(e.target.value)} required
                        className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 text-sm font-medium focus:outline-none focus:border-oceanic focus:ring-4 focus:ring-oceanic/10 transition-all placeholder:text-slate-400" />
                    </div>
                    <button type="submit" disabled={busy} className="w-full bg-oceanic hover:bg-electric text-white font-bold py-3.5 rounded-xl text-sm disabled:opacity-50 transition-colors shadow-lg shadow-oceanic/20 flex items-center justify-center gap-2 mt-2">
                      {busy ? <><Loader2 className="w-4 h-4 animate-spin" /> Authenticating…</> : 'Sign In Securely'}
                    </button>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}

          {/* ── Logged-in User Bar ── */}
          {user && (
            <motion.div {...fadeUp(5)} className="max-w-xl mx-auto mb-10 flex items-center justify-between glass-panel rounded-2xl px-5 py-4 border-slate-200/50">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-oceanic to-electric rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md shadow-oceanic/20 border border-white/20">
                  {(user.displayName || user.email || '?')[0].toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{user.displayName || 'App User'}</p>
                  <p className="text-xs text-slate-500 font-medium">{user.email}</p>
                </div>
              </div>
              <button onClick={() => signOut()} className="flex items-center gap-2 text-slate-500 hover:text-red-500 text-sm font-bold transition-colors bg-slate-100 hover:bg-red-50 px-3 py-1.5 rounded-lg">
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </motion.div>
          )}

          {/* ── Trust ── */}
          <motion.div {...fadeUp(7)} className="text-center space-y-5 text-sm text-slate-500 max-w-2xl mx-auto mt-12 pb-10">
            <div className="flex items-center justify-center gap-8 flex-wrap">
              <span className="flex items-center gap-2 font-bold text-slate-600 bg-white/50 px-3 py-1.5 rounded-full border border-slate-200/50"><Shield className="w-4 h-4 text-emerald-500" /> 100% Secure Checkout</span>
              <span className="flex items-center gap-2 font-bold text-slate-600 bg-white/50 px-3 py-1.5 rounded-full border border-slate-200/50"><Zap className="w-4 h-4 text-amber-500" /> Instant Activation</span>
              <span className="flex items-center gap-2 font-bold text-slate-600 bg-white/50 px-3 py-1.5 rounded-full border border-slate-200/50"><Crown className="w-4 h-4 text-oceanic" /> Cancel Anytime</span>
            </div>
            <p className="text-slate-400 font-medium flex items-center justify-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" /> UPI, Credit Cards, and NetBanking accepted via Razorpay.
            </p>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
