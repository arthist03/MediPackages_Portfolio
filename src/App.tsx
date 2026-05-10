/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Loader2 } from 'lucide-react';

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
  return (
    <div className="min-h-screen flex flex-col selection:bg-oceanic/20 selection:text-oceanic">
      <Navbar />
      <main className="grow">
        <AnimatedRoutes />
      </main>
      <Footer />
    </div>
  );
}
