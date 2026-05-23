/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useState, useEffect } from 'react';
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Loader2 } from 'lucide-react';
import SplashScreen from "./components/SplashScreen";

const Home = lazy(() => import("./pages/Home"));
const Features = lazy(() => import("./pages/Features"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const GetStarted = lazy(() => import("./pages/GetStarted.tsx"));
const AndroidBeta = lazy(() => import("./pages/AndroidBeta.tsx"));
const IOSBeta = lazy(() => import("./pages/IOSBeta.tsx"));
const Subscribe = lazy(() => import("./pages/Subscribe.tsx"));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      {/* @ts-ignore */}
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Suspense fallback={<PageLoader />}><Home /></Suspense>} />
        <Route path="/features" element={<Suspense fallback={<PageLoader />}><Features /></Suspense>} />
        <Route path="/about" element={<Suspense fallback={<PageLoader />}><AboutUs /></Suspense>} />
        <Route path="/contact" element={<Suspense fallback={<PageLoader />}><ContactUs /></Suspense>} />
        <Route path="/get-started" element={<Suspense fallback={<PageLoader />}><GetStarted /></Suspense>} />
        <Route path="/get-started/android" element={<Suspense fallback={<PageLoader />}><AndroidBeta /></Suspense>} />
        <Route path="/get-started/ios" element={<Suspense fallback={<PageLoader />}><IOSBeta /></Suspense>} />
        <Route path="/subscribe" element={<Suspense fallback={<PageLoader />}><Subscribe /></Suspense>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [renderApp, setRenderApp] = useState(false);

  useEffect(() => {
    // Mount the main app at 2000ms, which is 800ms before it becomes visible
    // and 340ms before the zoom-out starts at 2340ms (3 * 0.78).
    // This gives the browser plenty of time to mount, calculate styles,
    // and layout the home screen in the background without overlapping
    // with the active splash screen animations, avoiding layout-induced stutter.
    const timer = setTimeout(() => {
      setRenderApp(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {showSplash && (
          <SplashScreen key="splash" onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      {renderApp && (
        <div 
          className="min-h-screen flex flex-col selection:bg-oceanic/20 selection:text-oceanic"
          style={{
            visibility: showSplash && !renderApp ? "hidden" : "visible"
          }}
        >
          <Navbar />
          <main className="grow">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      )}
    </>
  );
}
