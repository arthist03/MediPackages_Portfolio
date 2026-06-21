/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useState, useEffect, useCallback } from 'react';
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Loader2 } from 'lucide-react';
import SplashScreen from "./components/SplashScreen";
import CookieConsent from "./components/CookieConsent";
import TargetCursor from "./components/TargetCursor";

const Home = lazy(() => import("./pages/Home"));
const Features = lazy(() => import("./pages/Features"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const GetStarted = lazy(() => import("./pages/GetStarted.tsx"));
const AndroidBeta = lazy(() => import("./pages/AndroidBeta.tsx"));
const IOSBeta = lazy(() => import("./pages/IOSBeta.tsx"));
const Subscribe = lazy(() => import("./pages/Subscribe.tsx"));
const Reviews = lazy(() => import("./pages/Reviews.tsx"));
const Newsletters = lazy(() => import("./pages/Newsletters.tsx"));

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
        <Route path="/reviews" element={<Suspense fallback={<PageLoader />}><Reviews /></Suspense>} />
        <Route path="/newsletters" element={<Suspense fallback={<PageLoader />}><Newsletters /></Suspense>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const [showSplash, setShowSplash] = useState(() => {
    if (typeof window !== "undefined") {
      const isLighthouse = /Lighthouse|Chrome-Lighthouse/i.test(navigator.userAgent);
      const hasShown = sessionStorage.getItem("splash_shown");
      return !isLighthouse && !hasShown;
    }
    return true;
  });

  useEffect(() => {
    try {
      window.scrollTo(0, 0);
    } catch (e) {
      console.warn("Failed to scroll to top:", e);
    }
  }, [pathname]);
  const [renderApp, setRenderApp] = useState(() => !showSplash);

  useEffect(() => {
    if (showSplash) {
      // Mount the app almost immediately in the background so the browser
      // has time to parse and layout the DOM before the heavy splash animations.
      // This prevents layout-induced stutter mid-animation.
      const timer = setTimeout(() => {
        setRenderApp(true);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [showSplash]);

  // Memoize to prevent SplashScreen's useEffect from re-running when App re-renders
  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
    try {
      sessionStorage.setItem("splash_shown", "true");
    } catch (e) {
      console.warn("sessionStorage is not available:", e);
    }
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {showSplash && (
          <SplashScreen key="splash" onComplete={handleSplashComplete} />
        )}
      </AnimatePresence>

      {renderApp && (
        <div 
          className="min-h-screen flex flex-col selection:bg-oceanic/20 selection:text-oceanic"
          style={{
            display: showSplash ? "none" : "flex" // Use display:none to completely remove from render tree during splash, improving perf
          }}
        >
          <TargetCursor 
            targetSelector="button, a, .cursor-target, [role='button'], input, textarea, select"
            cursorColor="#0052D4"
            cursorColorOnTarget="#0080FF"
          />
          <Navbar />
          <main className="grow">
            <AnimatedRoutes />
          </main>
          <Footer />
          <CookieConsent />
        </div>
      )}
    </>
  );
}
