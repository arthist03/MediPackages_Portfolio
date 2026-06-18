import { useEffect, useState } from "react";
import { motion, Variants } from "motion/react";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [step, setStep] = useState<"initial" | "merge" | "expand" | "exit">("initial");

  useEffect(() => {
    // 1. Snappily transition to merge state (M and P slide in)
    setStep("merge");

    // 2. Expand to show full MediPackages after 0.45s
    const expandTimer = setTimeout(() => {
      setStep("expand");
    }, 450);

    // 3. Zoom out to exit after 1.25s
    const exitTimer = setTimeout(() => {
      setStep("exit");
    }, 1250);

    // 4. Complete splash screen and unmount after 1.75s
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 1750);

    return () => {
      clearTimeout(expandTimer);
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  // Solid black background fading out during the exit phase
  const overlayVariants: Variants = {
    initial: { opacity: 1 },
    merge: { opacity: 1 },
    expand: { opacity: 1 },
    exit: {
      opacity: 0,
      transition: { duration: 0.5, ease: "easeInOut" as const }
    }
  };

  // Main logo container sequence: zoom-through exit at the end
  const logoContainerVariants: Variants = {
    initial: { scale: 0.95, opacity: 0 },
    merge: { 
      scale: 1, 
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" as const }
    },
    expand: { 
      scale: 1, 
      opacity: 1 
    },
    exit: { 
      scale: [1, 0.94, 15],
      opacity: [1, 1, 0],
      transition: { 
        duration: 0.5, 
        times: [0, 0.2, 1], 
        ease: ["easeInOut", "easeIn"] as const 
      }
    }
  };

  // M slides from left
  const mVariants: Variants = {
    initial: { x: -60, opacity: 0 },
    merge: { 
      x: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" as const }
    },
    expand: { x: 0, opacity: 1 },
    exit: { x: 0, opacity: 1 }
  };

  // P slides from right
  const pVariants: Variants = {
    initial: { x: 60, opacity: 0 },
    merge: { 
      x: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" as const }
    },
    expand: { x: 0, opacity: 1 },
    exit: { x: 0, opacity: 1 }
  };

  // "edi" reveals during expansion
  const ediVariants: Variants = {
    initial: { width: 0, opacity: 0 },
    merge: { width: 0, opacity: 0 },
    expand: { 
      width: "auto", 
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" as const }
    },
    exit: { width: "auto", opacity: 1 }
  };

  // "ackages" reveals during expansion
  const ackagesVariants: Variants = {
    initial: { width: 0, opacity: 0 },
    merge: { width: 0, opacity: 0 },
    expand: { 
      width: "auto", 
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" as const }
    },
    exit: { width: "auto", opacity: 1 }
  };

  // Subtitle: slides in under the expanded wordmark
  const subtitleVariants: Variants = {
    initial: { opacity: 0, y: 10 },
    merge: { opacity: 0, y: 10 },
    expand: { 
      opacity: 0.8, 
      y: 0,
      transition: { delay: 0.3, duration: 0.6, ease: "easeOut" as const }
    },
    exit: { opacity: 0 }
  };

  return (
    <motion.div
      variants={overlayVariants}
      initial="initial"
      animate={step}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black overflow-hidden"
      style={{
        backgroundColor: "#000000"
      }}
    >
      {/* Main logo animation wrapper - optimized with hardware GPU acceleration */}
      <motion.div
        variants={logoContainerVariants}
        initial="initial"
        animate={step}
        className="relative z-10 flex flex-col items-center justify-center"
        style={{
          willChange: "transform, opacity",
          transform: "translateZ(0)",
          backfaceVisibility: "hidden",
          WebkitFontSmoothing: "antialiased"
        }}
      >
        {/* Simple premium logo typography using 'Outfit' display font */}
        <div className="font-display text-5xl sm:text-7xl md:text-8xl font-black tracking-tight select-none flex items-center justify-center text-white">
          
          {/* Medi component: M + edi */}
          <div className="flex items-center overflow-hidden">
            <motion.span 
              variants={mVariants} 
              className="text-white"
            >
              M
            </motion.span>
            <motion.span 
              variants={ediVariants} 
              className="overflow-hidden whitespace-nowrap text-slate-200"
              style={{ display: "inline-block" }}
            >
              edi
            </motion.span>
          </div>

          {/* Packages component: P + ackages */}
          <div className="flex items-center overflow-hidden">
            <motion.span 
              variants={pVariants} 
              className="text-blue-400"
            >
              P
            </motion.span>
            <motion.span 
              variants={ackagesVariants} 
              className="overflow-hidden whitespace-nowrap text-blue-400"
              style={{ display: "inline-block" }}
            >
              ackages
            </motion.span>
          </div>
          
        </div>

        {/* Premium subtle subtext */}
        <motion.div
          variants={subtitleVariants}
          initial="initial"
          animate={step}
          className="mt-6 text-slate-500 font-mono text-xs tracking-[0.25em] uppercase text-center"
        >
          Clinical Decision Platform
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
