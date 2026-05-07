/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Routes, Route, useLocation } from "react-router-dom"; // ← FIXED import
import { AnimatePresence } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import Features from "./pages/Features";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import GetStarted from "./pages/GetStarted.tsx";
import AndroidBeta from "./pages/AndroidBeta.tsx";
import IOSBeta from "./pages/IOSBeta.tsx";
import Subscribe from "./pages/Subscribe.tsx";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      {/* @ts-ignore */}
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/get-started" element={<GetStarted />} />
        <Route path="/get-started/android" element={<AndroidBeta />} />
        <Route path="/get-started/ios" element={<IOSBeta />} />
        <Route path="/subscribe" element={<Subscribe />} />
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
