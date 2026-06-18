import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Globe,
  Smartphone,
  TabletSmartphone,
  Sparkles,
  Stethoscope,
  Search,
  FileText,
  CheckCircle,
  Activity,
  Layers,
  AlertCircle,
  TrendingUp,
  FileCheck,
  Download
} from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import SEO from "@/lib/SEO";

const cards = [
  {
    title: "Web App",
    description:
      "Open MediPackages instantly in browser. No install required, works perfectly on desktop and mobile.",
    cta: "Open Web App",
    to: `${import.meta.env.BASE_URL}app/index.html`,
    icon: Globe,
    style: "from-sky-400/20 to-sky-100",
    bgStyle: "bg-sky-500/10",
    iconColor: "text-sky-600",
    external: true,
  },
  {
    title: "Android Beta",
    description:
      "Join our Google Play closed beta and get early access to new AI-powered package search features.",
    cta: "Join Android Beta",
    to: "/get-started/android",
    icon: Smartphone,
    style: "from-emerald-400/20 to-emerald-100",
    bgStyle: "bg-emerald-500/10",
    iconColor: "text-emerald-600",
  },
  {
    title: "iOS Beta",
    description:
      "Register your Apple ID email and receive your TestFlight invitation quickly to test on iPhone.",
    cta: "Join iOS Beta",
    to: "/get-started/ios",
    icon: TabletSmartphone,
    style: "from-indigo-400/20 to-indigo-100",
    bgStyle: "bg-indigo-500/10",
    iconColor: "text-indigo-600",
  },
];

interface PackageExample {
  id: string;
  badge: string;
  title: string;
  inputType: 'narrative' | 'diagnostic' | 'direct';
  inputLabel: string;
  inputValue: string;
  highlights: string[];
  matchedPackage: {
    yojana: string;
    speciality: string;
    code: string;
    name: string;
    rate: string;
    confidence: string;
    complianceChecks: string[];
  };
}

const examples: PackageExample[] = [
  // --- DIAGNOSTIC-BASED EXAMPLES (2) ---
  {
    id: "diag-1",
    badge: "Investigation Match",
    title: "Mitral Valve Replacement",
    inputType: "diagnostic",
    inputLabel: "2D Echo Findings",
    inputValue: "Severe Rheumatic Mitral Stenosis, Mitral Valve Area (MVA) = 0.8 cm² (severe stenosis defined as < 1.0 cm²), severe subvalvular thickening, mean pressure gradient of 12 mmHg.",
    highlights: ["Severe Rheumatic Mitral Stenosis", "MVA = 0.8 cm²", "subvalvular thickening", "pressure gradient"],
    matchedPackage: {
      yojana: "MAA Yojana / PMJAY",
      speciality: "Cardio-thoracic & Vascular surgery",
      code: "2832-SV005B",
      name: "Single Valve Procedure | Mitral valve replacement / Mitral valve repair",
      rate: "₹1,30,800",
      confidence: "100% Match",
      complianceChecks: [
        "Echocardiography documents Mitral Valve Area < 1.0 cm²",
        "NYHA Class III symptoms confirmed",
        "Operative notes + Pre-auth approval attached"
      ]
    }
  },
  {
    id: "diag-2",
    badge: "Radiology Match",
    title: "Primary Total Knee Replacement",
    inputType: "diagnostic",
    inputLabel: "X-Ray Report",
    inputValue: "Weight-bearing bilateral knee AP/Lateral view: Grade IV Kellgren-Lawrence osteoarthritis on the right side. Severe medial compartment joint space narrowing, subchondral sclerosis, and osteophytes.",
    highlights: ["Grade IV Kellgren-Lawrence", "joint space narrowing", "subchondral sclerosis", "osteophytes"],
    matchedPackage: {
      yojana: "MAA Yojana / PMJAY",
      speciality: "Orthopaedics",
      code: "2840-SB039A",
      name: "Total Knee Replacement | Primary - Total Knee Replacement",
      rate: "₹40,000",
      confidence: "100% Match",
      complianceChecks: [
        "Bilateral weight-bearing X-rays confirming Grade IV OA",
        "Clinical photo of patient (pre-treatment) attached",
        "Age & clinical criteria verified"
      ]
    }
  },

  // --- DIRECT LOOKUPS (3) ---
  {
    id: "direct-1",
    badge: "Drug & Chemo Lookup",
    title: "Oral Capecitabine Chemotherapy",
    inputType: "direct",
    inputLabel: "Search Code / Term",
    inputValue: "2836-M01001A (CA Oral Head & Neck)",
    highlights: ["2836-M01001A", "Capecitabine"],
    matchedPackage: {
      yojana: "MAA Yojana / PMJAY",
      speciality: "Medical Oncology",
      code: "2836-M01001A",
      name: "CA Oral Head & Neck - Tab. CAPECITABINE",
      rate: "₹5,000",
      confidence: "Direct Match",
      complianceChecks: [
        "Histopathology report confirming head/neck CA",
        "Admission notes outlining the planned cycle count",
        "Claim requirement: Barcode of the drug + chemotherapy chart"
      ]
    }
  },
  {
    id: "direct-2",
    badge: "Ophthalmology Lookup",
    title: "Phacoemulsification (Cataract)",
    inputType: "direct",
    inputLabel: "Search Code / Term",
    inputValue: "2839-SE020A (Cataract Phaco Foldable)",
    highlights: ["2839-SE020A", "Phaco emulsification", "foldable hydrophobic"],
    matchedPackage: {
      yojana: "MAA Yojana / PMJAY",
      speciality: "Ophthalmology",
      code: "2839-SE020A",
      name: "Cataract surgery | Phaco emulsification with foldable hydrophobic acrylic IOL",
      rate: "₹4,500",
      confidence: "Direct Match",
      complianceChecks: [
        "Pre-treatment clinical photograph of the eye showing cataract",
        "Biometry report & vision assessment sheet",
        "Claim requirement: IOL sticker with barcode + post-treatment photo"
      ]
    }
  },
  {
    id: "direct-3",
    badge: "Burns Lookup",
    title: "Thermal Burns Management",
    inputType: "direct",
    inputLabel: "Search Code / Term",
    inputValue: "2847-BM001B (Thermal Burns)",
    highlights: ["2847-BM001B", "Thermal burns", "Upto 25%"],
    matchedPackage: {
      yojana: "MAA Yojana / PMJAY",
      speciality: "Burns Management",
      code: "2847-BM001B",
      name: "Thermal burns | Criteria 2: % Total Body Surface Area Burns (TBSA): Upto 25% (Includes skin grafting)",
      rate: "₹40,000",
      confidence: "Direct Match",
      complianceChecks: [
        "Clinical photographs with Rule of 9 chart signed by surgeon",
        "MLC Copy (Medico-Legal Case) if accident-related",
        "Daily progress notes + details of skin grafting"
      ]
    }
  },

  // --- HISTORY-BASED CLINICAL NARRATIVES (6) ---
  {
    id: "hist-1",
    badge: "Emergency Case Narrative",
    title: "Acute Appendicitis Appendicectomy",
    inputType: "narrative",
    inputLabel: "Patient History Record",
    inputValue: "A 28-year-old female presented to ER with severe periumbilical pain radiating to the right lower quadrant, nausea, and low-grade fever for 18 hours. Abdominal examination revealed tenderness at McBurney's point with rebound tenderness. WBC count: 14,000/mm³. Ultrasound of the abdomen showed non-compressible, blind-ended tubular structure measuring 8 mm in diameter, consistent with acute appendicitis. Patient was admitted for emergency laparoscopic appendectomy under general anesthesia.",
    highlights: ["28-year-old female", "periumbilical pain radiating to the right lower quadrant", "tenderness at McBurney's point", "Ultrasound", "appendicitis", "laparoscopic appendectomy"],
    matchedPackage: {
      yojana: "MAA Yojana / PMJAY",
      speciality: "General Surgery",
      code: "1835-SG017B",
      name: "Appendicectomy | Lap- Appendicectomy",
      rate: "₹15,600",
      confidence: "99.8% Match",
      complianceChecks: [
        "Emergency admission criteria verified",
        "USG report confirming appendix diameter > 6mm",
        "Rule Check: No overlapping surgical packages on same admission date"
      ]
    }
  },
  {
    id: "hist-2",
    badge: "Acute Case Narrative",
    title: "Obstructed Groin Inguinal Hernia",
    inputType: "narrative",
    inputLabel: "Patient History Record",
    inputValue: "A 62-year-old male with a history of hypertension presented with a sudden onset of intense pain and a painful swelling in the left groin for the last 6 hours. On exam, a tense, tender left inguinal mass was noted, which could not be reduced. Diagnosis of obstructed left inguinal hernia was made. The patient was taken for emergency open groin hernia repair with mesh under spinal anesthesia.",
    highlights: ["62-year-old male", "swelling in the left groin", "could not be reduced", "obstructed left inguinal hernia", "open groin hernia repair with mesh"],
    matchedPackage: {
      yojana: "MAA Yojana / PMJAY",
      speciality: "General Surgery",
      code: "2835-SG050A",
      name: "Groin Hernia Repair | Inguinal - Open",
      rate: "₹18,000",
      confidence: "99.5% Match",
      complianceChecks: [
        "Clinical history documents irreducibility & pain duration",
        "Intraoperative photos showing hernia sac and mesh placement",
        "Rule Check: Valid mesh implant specifications provided"
      ]
    }
  },
  {
    id: "hist-3",
    badge: "Elective Case Narrative",
    title: "Laparoscopic Cholecystectomy",
    inputType: "narrative",
    inputLabel: "Patient History Record",
    inputValue: "A 45-year-old female with recurrent episodes of biliary colic presents with acute right upper quadrant pain radiating to the back, associated with fatty food ingestion. Abdominal ultrasound shows a distended gallbladder containing multiple shadowing gallstones (largest 1.5 cm) and a thickened gallbladder wall of 4.5 mm. CBD is normal. Diagnosed with chronic calculous cholecystitis, scheduled for elective laparoscopic cholecystectomy.",
    highlights: ["45-year-old female", "biliary colic", "right upper quadrant pain", "ultrasound", "gallbladder containing multiple shadowing gallstones", "laparoscopic cholecystectomy"],
    matchedPackage: {
      yojana: "MAA Yojana / PMJAY",
      speciality: "General Surgery",
      code: "1835-SG039C",
      name: "Cholecystectomy | Without Exploration of CBD - Lap",
      rate: "₹20,000",
      confidence: "99.7% Match",
      complianceChecks: [
        "Ultrasound confirming gallbladder stones + wall thickening",
        "Liver Function Tests showing normal bilirubin (excludes CBD exploration)",
        "Pre-auth approved for elective lap procedure"
      ]
    }
  },
  {
    id: "hist-4",
    badge: "Cardiology Case Narrative",
    title: "Coronary Angioplasty (PTCA)",
    inputType: "narrative",
    inputLabel: "Patient History Record",
    inputValue: "A 58-year-old male, diabetic and hypertensive, presents with exertional chest tightness (Class III angina) for 3 months. Coronary angiogram reveals 95% stenosis in the mid-Left Anterior Descending (LAD) artery. He is scheduled for percutaneous transluminal coronary angioplasty (PTCA) with a drug-eluting stent (DES) under local anesthesia.",
    highlights: ["58-year-old male", "Class III angina", "Coronary angiogram", "95% stenosis", "Left Anterior Descending (LAD)", "angioplasty", "stent"],
    matchedPackage: {
      yojana: "MAA Yojana / PMJAY",
      speciality: "Cardiology",
      code: "2831-MC011A",
      name: "PTCA, inclusive of diagnostic angiogram | PTCA, inclusive of diagnostic angiogram",
      rate: "₹40,000",
      confidence: "99.2% Match",
      complianceChecks: [
        "Angiography CD/report documenting stenosis > 70% in major artery",
        "DES Stent barcode/sticker details provided in claims",
        "Rule Check: PTCA code automatically includes diagnostic angiogram fee"
      ]
    }
  },
  {
    id: "hist-5",
    badge: "Cardio-thoracic Case Narrative",
    title: "Coronary Artery Bypass Grafting (CABG)",
    inputType: "narrative",
    inputLabel: "Patient History Record",
    inputValue: "A 65-year-old male with severe chest pain on minimal exertion (angina class III). Diagnostic angiogram revealed triple vessel coronary artery disease (LAD 90% stenosis, LCx 85%, RCA 90% stenosis) with preserved ejection fraction (50%). Scheduled for elective CABG on pump using LIMA-to-LAD graft and saphenous vein grafts to LCx and RCA.",
    highlights: ["65-year-old male", "triple vessel coronary artery disease", "LAD 90% stenosis", "LCx 85%", "RCA 90%", "CABG", "saphenous vein grafts"],
    matchedPackage: {
      yojana: "MAA Yojana / PMJAY",
      speciality: "Cardio-thoracic & Vascular surgery",
      code: "2832-SV004A",
      name: "Coronary artery bypass grafting (CABG), including intra operative balloon pump (if required)",
      rate: "₹1,29,910",
      confidence: "99.6% Match",
      complianceChecks: [
        "Angiogram report showing multi-vessel disease",
        "Perfusionist chart + operative notes detailing cardiopulmonary bypass",
        "ICU flow sheets + discharge summary attached"
      ]
    }
  },
  {
    id: "hist-6",
    badge: "Oncology Case Narrative",
    title: "Modified Radical Mastectomy",
    inputType: "narrative",
    inputLabel: "Patient History Record",
    inputValue: "A 48-year-old female presents with a painless, firm lump in the outer quadrant of the left breast measuring 2.5 cm. Mammogram confirms a highly suspicious mass (BI-RADS 5). Core needle biopsy reports Invasive Ductal Carcinoma, ER/PR positive, HER2 negative. Staging scans are clear of distant metastasis. The patient undergoes a left-sided Modified Radical Mastectomy (MRM) with axillary lymph node dissection.",
    highlights: ["48-year-old female", "BI-RADS 5", "Core needle biopsy", "Invasive Ductal Carcinoma", "Modified Radical Mastectomy", "axillary lymph node dissection"],
    matchedPackage: {
      yojana: "MAA Yojana / PMJAY",
      speciality: "Surgical Oncology",
      code: "2845-SG075B",
      name: "Mastectomy | Radical / Modified Radical Mastectomy",
      rate: "₹25,000",
      confidence: "99.4% Match",
      complianceChecks: [
        "Biopsy report confirming Invasive Ductal Carcinoma",
        "Mammography report (BI-RADS 5) attached",
        "Post-treatment histopathology of mastectomy specimen uploaded"
      ]
    }
  }
];

export default function GetStarted() {
  const [activeTab, setActiveTab] = useState<'narrative' | 'diagnostic' | 'direct'>('narrative');
  const [showScrollBtn, setShowScrollBtn] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const target = document.getElementById("download-apps");
      if (target) {
        const rect = target.getBoundingClientRect();
        // Hide button if the target section is already in view (near the top/mid screen)
        if (rect.top < window.innerHeight * 0.75) {
          setShowScrollBtn(false);
        } else {
          setShowScrollBtn(true);
        }
      }
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once initially to check status
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToApps = () => {
    const element = document.getElementById("download-apps");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Helper function to highlight text matches
  const highlightText = (text: string, highlights: string[]) => {
    if (!highlights || highlights.length === 0) return text;
    
    // Create a regex matching any of the highlights (case insensitive)
    const escaped = highlights.map(h => h.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'));
    const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
    const parts = text.split(regex);
    
    return (
      <>
        {parts.map((part, i) => 
          regex.test(part) ? (
            <span key={i} className="bg-oceanic/10 text-oceanic font-bold px-1.5 py-0.5 rounded border border-oceanic/20 transition-colors">
              {part}
            </span>
          ) : (
            part
          )
        )}
      </>
    );
  };

  const filteredExamples = examples.filter(item => item.inputType === activeTab);

  return (
    <>
      <SEO
        title="Get Started — MediPackages"
        description="Get started with MediPackages — join Android or iOS beta, or open the web app for PMJAY & MAA Yojana package search and validation."
        keywords="Get started MediPackages, Android beta, iOS beta, web app, PMJAY"
      />
      <PageTransition className="pt-32 pb-24 mesh-bg relative min-h-screen overflow-hidden">
        {/* Floating background orbs */}
        <div className="absolute top-[20%] left-[5%] w-[400px] h-[400px] bg-oceanic/10 rounded-full blur-[100px] animate-blob" />
        <div className="absolute bottom-[20%] right-[5%] w-[500px] h-[500px] bg-electric/10 rounded-full blur-[100px] animate-blob" style={{ animationDelay: '3s' }} />

        <section className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Page Hero */}
          <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/60 backdrop-blur-md text-oceanic text-sm font-bold border border-white/80 mb-6 shadow-sm shadow-oceanic/5"
            >
              <Sparkles className="w-4 h-4 text-oceanic" /> Interactive Playground
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]"
            >
              Experience <span className="text-gradient">MediPackages</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-slate-600 text-xl font-medium max-w-2xl mx-auto"
            >
              Explore how our smart engine matches clinical cases, diagnostics, and code searches to PMJAY & MAA Yojana packages, then select your platform below.
            </motion.p>
          </div>

          {/* Interactive Examples Showcase (Now Prominent and at the Top) */}
          <div className="max-w-6xl mx-auto mb-28">
            {/* Interactive category buttons */}
            <div className="flex flex-col items-center justify-center gap-3 mb-12 bg-white/60 backdrop-blur-md p-6 rounded-3xl border border-white/80 shadow-[0_8px_30px_rgba(0,82,212,0.04)] max-w-3xl mx-auto">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-oceanic opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-oceanic"></span>
                </span>
                Click a button below to switch category:
              </span>
              <div className="flex flex-wrap justify-center gap-2.5">
                {[
                  { id: 'narrative', label: 'Clinical Narratives', count: 6, icon: Stethoscope },
                  { id: 'diagnostic', label: 'Diagnostic Matches', count: 2, icon: Layers },
                  { id: 'direct', label: 'Direct Lookups', count: 3, icon: Search }
                ].map(tab => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`group flex items-center gap-2.5 px-5 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 transform active:scale-95 cursor-pointer ${
                        isActive
                          ? "bg-slate-900 text-white shadow-lg shadow-slate-950/20 scale-[1.02] border border-slate-900"
                          : "bg-white text-slate-700 hover:text-slate-950 hover:bg-slate-50 hover:scale-[1.01] border border-slate-200 hover:border-slate-350 shadow-sm"
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${isActive ? "text-emerald-400" : "text-slate-400 group-hover:text-slate-600"}`} />
                      <span>{tab.label}</span>
                      <span className={`text-[11px] px-2 py-0.5 rounded-full font-bold transition-colors ${
                        isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                      }`}>
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Examples grid */}
            <div className="grid grid-cols-1 gap-10">
              <AnimatePresence mode="popLayout">
                {filteredExamples.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="glass-panel rounded-[2.5rem] border border-white/80 p-8 sm:p-10 shadow-sm relative overflow-hidden group hover:scale-[1.005] duration-300"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
                      
                      {/* Left: Input query representation */}
                      <div className="flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200/60 pb-8 lg:pb-0 lg:pr-10">
                        <div>
                          <div className="flex items-center justify-between mb-6">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 font-bold text-xs">
                              {item.badge}
                            </span>
                            <span className="text-[11px] font-mono text-slate-400">INPUT SOURCE</span>
                          </div>
                          
                          <h3 className="text-xl font-extrabold text-slate-900 mb-4 tracking-tight">
                            {item.title}
                          </h3>
                          
                          {/* Simulated clinical notebook sheet */}
                          <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl font-medium text-sm text-slate-700 leading-relaxed shadow-inner font-mono relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-full bg-oceanic/40"></div>
                            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 font-sans">
                              {item.inputLabel}
                            </span>
                            <p className="whitespace-pre-line text-[13px]">
                              {highlightText(item.inputValue, item.highlights)}
                            </p>
                          </div>
                        </div>

                        {/* Interactive Match bar */}
                        <div className="mt-8 flex items-center gap-3 bg-oceanic/5 p-4 rounded-xl border border-oceanic/10 text-oceanic text-xs font-bold w-fit">
                          <Activity className="w-4 h-4 animate-pulse shrink-0" />
                          <span>MediPackages Rule Matcher Active</span>
                        </div>
                      </div>

                      {/* Right: Matches & Outcomes */}
                      <div className="flex flex-col justify-between lg:pl-2">
                        <div>
                          <div className="flex items-center justify-between mb-6">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-100">
                              <CheckCircle className="w-3.5 h-3.5 fill-emerald-100" /> Verified
                            </span>
                            <span className="text-xs font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-sm">
                              {item.matchedPackage.confidence}
                            </span>
                          </div>

                          <div className="mb-6">
                            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Matched Yojana Package</span>
                            <div className="text-xs text-oceanic font-bold mb-1.5">
                              {item.matchedPackage.yojana} &bull; {item.matchedPackage.speciality}
                            </div>
                            <div className="text-base font-bold text-slate-800 font-mono inline-block bg-slate-100 px-2 py-1 rounded border border-slate-200/50 mb-3">
                              Code: {item.matchedPackage.code}
                            </div>
                            <h4 className="text-lg font-extrabold text-slate-900 leading-snug">
                              {item.matchedPackage.name}
                            </h4>
                          </div>

                          {/* Pre-Auth Verification list */}
                          <div className="mb-8">
                            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Verified Pre-Auth & Claims Compliance</span>
                            <ul className="space-y-2">
                              {item.matchedPackage.complianceChecks.map((check, cIdx) => (
                                <li key={cIdx} className="flex items-start gap-2.5 text-xs text-slate-600 font-medium leading-relaxed">
                                  <FileCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                  <span>{check}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Procedure Rate */}
                        <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 flex items-center justify-between text-white shadow-md">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                              <TrendingUp className="w-5 h-5 text-emerald-400" />
                            </div>
                            <div>
                              <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Yojana Rate</span>
                              <span className="text-xs font-bold text-slate-300">Standard Package Rate</span>
                            </div>
                          </div>
                          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-display">
                            {item.matchedPackage.rate}
                          </div>
                        </div>

                      </div>

                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {/* Empty State */}
              {filteredExamples.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white/40 border border-slate-200/50 rounded-3xl p-16 text-center shadow-sm"
                >
                  <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-slate-800 mb-1">No matching examples found</h3>
                  <p className="text-slate-500 text-sm max-w-sm mx-auto">Try typing another symptom or code, or switch to another category tab.</p>
                </motion.div>
              )}
            </div>
          </div>

          {/* Choose Your Platform Section (Moved below the interactive playground) */}
          <div id="download-apps" className="mt-20 border-t border-slate-200/60 pt-20 max-w-6xl mx-auto scroll-mt-24">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-electric/10 text-electric font-bold text-xs mb-4 uppercase tracking-wider">
                <Smartphone className="w-3.5 h-3.5" /> Platform Support
              </span>
              <h2 className="font-display text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                Launch MediPackages
              </h2>
              <p className="text-slate-600 font-medium text-lg">
                Pick your preferred platform to start verifying your own hospital records and patient details.
              </p>
            </div>

            {/* Platforms Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {cards.map((card, idx) => {
                const CardIcon = card.icon;
                const className =
                  "group glass-panel rounded-[2.5rem] border border-white/80 p-8 sm:p-10 shadow-[0_8px_30px_rgba(0,82,212,0.06)] hover:shadow-[0_20px_40px_rgba(0,82,212,0.12)] transition-all duration-500 hover:-translate-y-2 h-full flex flex-col relative overflow-hidden";

                const content = (
                  <>
                    <div className={`absolute top-0 right-0 w-32 h-32 ${card.bgStyle} rounded-bl-[100px] -mr-4 -mt-4 transition-transform duration-500 group-hover:scale-110 blur-xl opacity-50`}></div>
                    
                    <div
                      className={`relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br ${card.style} flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform duration-500`}
                    >
                      <CardIcon size={32} className={card.iconColor} />
                    </div>
                    <h2 className="relative z-10 font-display text-2xl font-extrabold text-slate-900 mb-4">
                      {card.title}
                    </h2>
                    <p className="relative z-10 text-slate-600 font-medium leading-relaxed mb-10 flex-1">
                      {card.description}
                    </p>
                    <div className="relative z-10 inline-flex items-center gap-2 text-slate-900 font-bold text-sm bg-white/50 w-fit px-5 py-3 rounded-xl border border-slate-200/50 group-hover:bg-white group-hover:text-oceanic transition-all group-hover:shadow-md">
                      {card.cta}
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </>
                );

                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.15, type: "spring", bounce: 0.2 }}
                  >
                    {card.external ? (
                      <a href={card.to} className={className}>
                        {content}
                      </a>
                    ) : (
                      <Link to={card.to} className={className}>
                        {content}
                      </Link>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Floating Download Button */}
          <AnimatePresence>
            {showScrollBtn && (
              <motion.button
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={scrollToApps}
                className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-linear-to-r from-oceanic to-electric text-white text-sm font-bold shadow-[0_8px_30px_rgba(0,82,212,0.3)] border border-white/20 hover:shadow-[0_12px_40px_rgba(0,82,212,0.5)] transition-all cursor-pointer group hover:scale-[1.03] active:scale-95"
              >
                <Download className="w-4 h-4 animate-bounce group-hover:animate-none shrink-0" />
                <span>Download App</span>
              </motion.button>
            )}
          </AnimatePresence>
        </section>
      </PageTransition>
    </>
  );
}
