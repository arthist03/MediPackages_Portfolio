import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Check, Crown, Zap, Shield, Sparkles, LogOut, Loader2, X, AlertCircle, ScanLine, Brain, Flame, FileText, HeadphonesIcon, Calendar, Receipt, ExternalLink, CreditCard } from 'lucide-react';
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

interface SubStatus {
  plan: string; status: string; endDate: Date | null;
  trialEndDate: Date | null; grantedBy: string | null;
  razorpaySubscriptionId: string | null; isPro: boolean;
}

const features = [
  { icon: Brain,    name: 'AI Smart Search',       free: '15K tokens/day', pro: '50K tokens/day' },
  { icon: ScanLine, name: 'OCR Document Scanner',   free: false,            pro: true },
  { icon: Flame,    name: 'Streak Bonus Tokens',    free: false,            pro: '+5K per streak' },
  { icon: FileText, name: 'PDF Export',              free: false,            pro: true },
  { icon: Check,    name: 'Unlimited Search & Cart', free: true,             pro: true },
  { icon: HeadphonesIcon, name: 'Priority Support',  free: false,            pro: true },
];

const fadeUp = (i: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  // Reduced delay from 0.08s to 0.04s for snappier loading
  transition: { duration: 0.45, delay: i * 0.04 },
});

export default function Subscribe() {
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

    // 1. Process any pending OAuth redirect first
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
        // 2. Start listening to auth state AFTER redirect finishes
        unsubAuth = onAuthChange(async u => {
          setUser(u);
          if (u) {
            try {
              setSub(await getUserSubscription(u.uid));
              loadDetails(u.uid);
              // Register this web session and listen for conflicts
              await setActiveSession(u.uid);
              unsubSession(); // clear previous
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
      // If the API auto-synced Firestore (webhook missed), refresh sub status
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
    // If already subscribed, just refresh details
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

  if (loading) return <div className="min-h-screen flex items-center justify-center pt-28"><Loader2 className="w-8 h-8 animate-spin text-blue-600" /></div>;

  return (
    <div className="min-h-screen pt-28 pb-20 bg-gradient-to-b from-slate-50 via-white to-blue-50/40">
      <div className="max-w-5xl mx-auto px-4">

        {/* ── Hero ── */}
        <motion.div {...fadeUp(0)} className="text-center mb-14">
          <span className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 to-yellow-100 px-4 py-1.5 rounded-full mb-5 text-sm font-semibold text-amber-700 shadow-sm border border-amber-200/50">
            <Crown className="w-4 h-4" /> {sub?.isPro ? 'Pro Dashboard' : 'MediPackages Pro'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            {sub?.isPro ? (
              <>Your Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Access</span></>
            ) : (
              <>Simple pricing,<br className="hidden sm:block" /> powerful features</>
            )}
          </h1>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            {sub?.isPro ? (
              <>Manage your subscription, billing details, and invoices below.</>
            ) : (
              <>Everything you need for PMJAY &amp; Maa Yojana — starting at just <strong className="text-slate-800">₹99/month</strong>.</>
            )}
          </p>
        </motion.div>

        {/* ── Message Banner ── */}
        {msg && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
            className={`max-w-xl mx-auto mb-8 p-4 rounded-xl border text-sm font-medium flex items-start gap-3 ${msg.t === 'ok' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : msg.t === 'err' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-blue-50 border-blue-200 text-blue-700'}`}>
            {msg.t === 'err' ? <AlertCircle className="w-5 h-5 shrink-0" /> : <Sparkles className="w-5 h-5 shrink-0" />}
            <span className="flex-1">{msg.text}</span>
            <button onClick={() => setMsg(null)}><X className="w-4 h-4" /></button>
          </motion.div>
        )}

        {sessionConflict && (
          <motion.div {...fadeUp(0)} className="w-full max-w-2xl mx-auto bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex gap-3 items-start backdrop-blur-md mb-8">
            <AlertCircle className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-red-500 font-bold">Account in use on another device</h3>
              <p className="text-red-400/90 text-sm mt-1">Smart Search is disabled. Please ensure you are only logged in on one device at a time to use premium features.</p>
            </div>
          </motion.div>
        )}

        {/* ── Plan Cards ── */}
        {!sub?.isPro && (
          <div className="grid md:grid-cols-2 gap-6 mb-16 max-w-3xl mx-auto">
            {/* Free */}
          <motion.div {...fadeUp(1)} className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm flex flex-col">
            <h3 className="text-lg font-bold text-slate-900">Free</h3>
            <p className="text-slate-400 text-sm mb-5">Basic package search</p>
            <p className="text-4xl font-extrabold text-slate-900 mb-7">₹0<span className="text-base font-normal text-slate-400">/mo</span></p>
            <ul className="space-y-3.5 flex-1">
              {features.map((f, i) => {
                const Icon = f.icon;
                const has = !!f.free;
                return (
                  <motion.li key={f.name} {...fadeUp(i * 0.5 + 2)} className="flex items-center gap-3 text-sm">
                    <span className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${has ? 'bg-emerald-50 text-emerald-500' : 'bg-slate-50 text-slate-300'}`}>
                      {has ? <Icon className="w-4 h-4" /> : <X className="w-3.5 h-3.5" />}
                    </span>
                    <span className={has ? 'text-slate-700' : 'text-slate-400 line-through'}>
                      {f.name}
                      {typeof f.free === 'string' && <span className="text-slate-400 ml-1 text-xs">({f.free})</span>}
                    </span>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>

          {/* Pro */}
          <motion.div {...fadeUp(2)} className="relative bg-gradient-to-br from-blue-600 via-indigo-600 to-indigo-700 rounded-2xl p-7 text-white shadow-2xl shadow-blue-600/20 flex flex-col">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-[11px] font-extrabold px-4 py-1 rounded-full tracking-wide shadow-lg">
              RECOMMENDED
            </div>
            <h3 className="text-lg font-bold">Pro</h3>
            <p className="text-blue-200 text-sm mb-5">Full power unlocked</p>
            <p className="text-4xl font-extrabold mb-1">₹99<span className="text-base font-normal text-blue-200">/mo</span></p>
            <p className="text-blue-200/70 text-xs mb-7">2-day free trial for new users</p>
            <ul className="space-y-3.5 flex-1">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.li key={f.name} {...fadeUp(i * 0.5 + 2.5)} className="flex items-center gap-3 text-sm">
                    <span className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-emerald-300" />
                    </span>
                    <span>
                      {f.name}
                      {typeof f.pro === 'string' && <span className="text-blue-200 ml-1 text-xs">({f.pro})</span>}
                    </span>
                  </motion.li>
                );
              })}
            </ul>

            {/* Subscribe CTA — always visible */}
            {sub?.isPro ? (
              <div className="mt-7 text-center text-sm text-blue-200">✅ You're on this plan</div>
            ) : (
              <button onClick={() => user ? doSubscribe() : setShowLogin(true)} disabled={busy}
                className="mt-7 w-full bg-white text-blue-700 font-bold py-3.5 rounded-xl text-sm hover:bg-blue-50 transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg">
                {busy ? <><Loader2 className="w-4 h-4 animate-spin" /> Processing…</> : <><Zap className="w-4 h-4" /> Subscribe — ₹99/month</>}
              </button>
            )}
          </motion.div>
        </div>
        )}

        {/* ── Payment Verifying Overlay ── */}
        {verifying && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center">
              <div className="w-20 h-20 mx-auto bg-blue-50/50 rounded-full flex items-center justify-center mb-6 relative">
                <div className="absolute inset-0 border-[3px] border-blue-400 rounded-full border-t-transparent animate-spin"></div>
                <div className="absolute inset-2 border-[3px] border-indigo-300 rounded-full border-b-transparent animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
                <Zap className="w-8 h-8 text-blue-600 animate-pulse" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Verifying Payment</h3>
              <p className="text-slate-500 mb-6 text-sm leading-relaxed">
                Your money is safe! Please don't close this window. We are securely activating your premium features.
              </p>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <div className="text-4xl font-black text-blue-600 mb-1">{verifyCountdown}s</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Estimated Time</div>
              </div>
            </motion.div>
          </div>
        )}

        {/* ── Active Subscription Card ── */}
        {user && sub?.isPro && (
          <motion.div {...fadeUp(3)} className="max-w-2xl mx-auto mb-14 space-y-4">
            {/* Main Status Card */}
            <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl p-6 text-white shadow-xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center"><Crown className="w-5 h-5" /></div>
                <div>
                  <h2 className="text-lg font-bold">You're Pro! 🎉</h2>
                  <p className="text-blue-200 text-sm">Your subscription is active</p>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
                {[
                  ['Plan', sub.plan === 'trial' ? 'Trial' : 'Pro Monthly'],
                  ['Status', sub.status === 'cancelled' ? '⚠️ Cancelled' : '✅ Active'],
                  [sub.plan === 'trial' ? 'Trial Ends' : 'Renews On', sub.endDate ? sub.endDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'],
                  ['AI Tokens', '50,000/day'],
                  ['Next Charge', subDetails?.subscription?.chargeAt ? new Date(subDetails.subscription.chargeAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'],
                  ['Amount', `₹${subDetails?.subscription?.amount || 99}/mo`],
                ].map(([l, v]) => (
                  <div key={l} className="bg-white/10 rounded-xl p-3">
                    <p className="text-blue-200 text-[11px] font-medium mb-0.5">{l}</p>
                    <p className="font-bold text-sm capitalize">{v}</p>
                  </div>
                ))}
              </div>

              {/* Subscription ID */}
              {subDetails?.subscription?.id && (
                <div className="bg-white/5 rounded-lg px-3 py-2 mb-4 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-blue-200 shrink-0" />
                  <p className="text-[11px] text-blue-200">Subscription ID: <span className="font-mono text-white/80">{subDetails.subscription.id}</span></p>
                </div>
              )}

              <div className="flex items-center gap-4 flex-wrap">
                {sub.status !== 'cancelled' && (sub.grantedBy === 'payment' || sub.grantedBy === 'trial') && (
                  <button onClick={() => setCancelOpen(true)} className="text-xs text-blue-200 hover:text-white underline underline-offset-2">Cancel subscription</button>
                )}
                {sub.status === 'cancelled' && <p className="text-xs text-yellow-200">⚠️ Cancelled — active until {sub.endDate?.toLocaleDateString('en-IN')}</p>}
                {subDetails?.subscription?.shortUrl && (
                  <a href={subDetails.subscription.shortUrl} target="_blank" rel="noreferrer" className="text-xs text-blue-200 hover:text-white flex items-center gap-1">
                    <ExternalLink className="w-3 h-3" /> Razorpay Portal
                  </a>
                )}
              </div>
            </div>

            {/* Billing Info Card */}
            {subDetails?.subscription && (
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-sm font-bold text-slate-900">Billing Details</h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                  {[
                    ['Current Period Start', subDetails.subscription.currentStart ? new Date(subDetails.subscription.currentStart).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'],
                    ['Current Period End', subDetails.subscription.currentEnd ? new Date(subDetails.subscription.currentEnd).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'],
                    ['Payments Made', `${subDetails.subscription.paidCount || 0} of ${subDetails.subscription.totalCount || '∞'}`],
                    ['Remaining Cycles', subDetails.subscription.remainingCount ?? '—'],
                    ['Razorpay Status', subDetails.subscription.status || '—'],
                    ['Created', subDetails.subscription.createdAt ? new Date(subDetails.subscription.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'],
                  ].map(([l, v]) => (
                    <div key={l} className="bg-slate-50 rounded-xl p-3">
                      <p className="text-[11px] text-slate-400 font-medium mb-0.5">{l}</p>
                      <p className="font-semibold text-slate-800 capitalize">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Invoices Card */}
            {subDetails?.invoices && subDetails.invoices.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Receipt className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-sm font-bold text-slate-900">Payment History</h3>
                </div>
                <div className="divide-y divide-slate-100">
                  {subDetails.invoices.map((inv: any) => (
                    <div key={inv.id} className="flex items-center justify-between py-3">
                      <div>
                        <p className="text-sm font-semibold text-slate-800">₹{inv.amount}</p>
                        <p className="text-xs text-slate-400">{inv.date ? new Date(inv.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          inv.status === 'paid' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                        }`}>{inv.status}</span>
                        {inv.shortUrl && (
                          <a href={inv.shortUrl} target="_blank" rel="noreferrer" className="text-indigo-500 hover:text-indigo-700">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {detailsLoading && (
              <div className="text-center py-4">
                <Loader2 className="w-5 h-5 animate-spin text-indigo-400 mx-auto" />
                <p className="text-xs text-slate-400 mt-1">Loading billing details…</p>
              </div>
            )}
          </motion.div>
        )}

        {/* ── Cancel Confirm Modal ── */}
        {cancelOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl">
              <h3 className="text-lg font-bold text-slate-900 mb-2">Cancel Subscription?</h3>
              <p className="text-sm text-slate-600 mb-6">You'll keep Pro until the current period ends.</p>
              <div className="flex gap-3">
                <button onClick={() => setCancelOpen(false)} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50">Keep</button>
                <button onClick={doCancel} disabled={busy} className="flex-1 py-2.5 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 disabled:opacity-50">
                  {busy ? 'Cancelling…' : 'Yes, Cancel'}
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── Login Modal (triggered by Subscribe button) ── */}
        {showLogin && !user && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl max-w-sm w-full p-7 shadow-2xl relative">
              <button onClick={() => { setShowLogin(false); setEmailMode(false); }} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
              <h2 className="text-xl font-bold text-slate-900 mb-1 text-center">Log in to subscribe</h2>
              <p className="text-sm text-slate-500 text-center mb-6">An account is required to link your subscription. If you are a new user, please create an account in the MediPackages app first.</p>

              <button onClick={doGoogle} disabled={busy}
                className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition-all mb-4 disabled:opacity-50">
                <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                Continue with Google
              </button>

              <div className="flex items-center gap-4 my-4"><div className="flex-1 h-px bg-slate-200" /><span className="text-xs text-slate-400">OR</span><div className="flex-1 h-px bg-slate-200" /></div>

              {!emailMode ? (
                <button onClick={() => setEmailMode(true)} className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium py-2">Sign in with email</button>
              ) : (
                <form onSubmit={doEmail} className="space-y-3">
                  <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30" />
                  <input type="password" placeholder="Password" value={pass} onChange={e => setPass(e.target.value)} required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30" />
                  <button type="submit" disabled={busy} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl text-sm disabled:opacity-50">
                    {busy ? 'Signing in…' : 'Sign In'}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}

        {/* ── Logged-in User Bar ── */}
        {user && (
          <motion.div {...fadeUp(5)} className="max-w-xl mx-auto mb-8 flex items-center justify-between bg-white rounded-xl border border-slate-100 px-4 py-3 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                {(user.displayName || user.email || '?')[0].toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{user.displayName || 'User'}</p>
                <p className="text-xs text-slate-500">{user.email}</p>
              </div>
            </div>
            <button onClick={() => signOut()} className="flex items-center gap-1.5 text-slate-500 hover:text-slate-700 text-sm"><LogOut className="w-4 h-4" /> Sign Out</button>
          </motion.div>
        )}



        {/* ── Trust ── */}
        <motion.div {...fadeUp(7)} className="text-center space-y-4 text-sm text-slate-500">
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <span className="flex items-center gap-1.5"><Shield className="w-4 h-4" /> Secured by Razorpay</span>
            <span className="flex items-center gap-1.5"><Zap className="w-4 h-4" /> Instant activation</span>
            <span className="flex items-center gap-1.5"><Crown className="w-4 h-4" /> Cancel anytime</span>
          </div>
          <p className="text-slate-400">2-day free trial for new users · UPI, Cards, NetBanking accepted</p>
        </motion.div>
      </div>
    </div>
  );
}
