import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SplashProps {
  onFinish: () => void;
}

export default function Splash({ onFinish }: SplashProps) {
  const [phase, setPhase] = useState<"logo" | "text" | "exit">("logo");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("text"), 1200);
    const t2 = setTimeout(() => setPhase("exit"), 3200);
    const t3 = setTimeout(() => onFinish(), 4000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onFinish]);

  return (
    <AnimatePresence>
      {phase !== "exit" ? (
        <motion.div
          key="splash"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "linear-gradient(135deg, #080c18 0%, #0d1225 40%, #080c18 100%)" }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Ambient background blobs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute w-[600px] h-[600px] rounded-full"
              style={{
                background: "radial-gradient(circle, hsl(43 96% 56% / 0.08) 0%, transparent 70%)",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="grid-pattern absolute inset-0 opacity-30" />
          </div>

          {/* Logo area */}
          <div className="relative flex flex-col items-center gap-8">
            {/* Animated Logo */}
            <motion.div
              initial={{ x: -600, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{
                x: { type: "spring", stiffness: 80, damping: 18, mass: 1.2 },
                opacity: { duration: 0.3 },
              }}
              className="relative flex items-center justify-center"
            >
              {/* Outer ring */}
              <motion.div
                className="absolute w-40 h-40 rounded-full border border-amber-400/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              />
              {/* Middle ring */}
              <motion.div
                className="absolute w-32 h-32 rounded-full border border-amber-400/30"
                animate={{ rotate: -360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />

              {/* Logo circle */}
              <motion.div
                className="relative w-24 h-24 rounded-full gold-gradient flex items-center justify-center shadow-2xl"
                style={{ boxShadow: "0 0 40px hsl(43 96% 56% / 0.4), 0 0 80px hsl(43 96% 56% / 0.15)" }}
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                  <path
                    d="M22 4C12.06 4 4 12.06 4 22s8.06 18 18 18 18-8.06 18-18S31.94 4 22 4z"
                    fill="rgba(0,0,0,0.2)"
                  />
                  <path
                    d="M14 16h16M14 22h10M14 28h16"
                    stroke="#080c18"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="30" cy="22" r="5" fill="#080c18" opacity="0.7" />
                  <path d="M28 22l2 2 4-4" stroke="hsl(43 96% 56%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.div>
            </motion.div>

            {/* Welcome text */}
            <AnimatePresence>
              {(phase === "text" || phase === "exit") && (
                <motion.div
                  initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="text-center"
                >
                  <motion.p
                    className="text-sm tracking-[0.4em] text-amber-400/60 uppercase mb-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  >
                    Secure · Fast · Reliable
                  </motion.p>
                  <h1 className="text-4xl md:text-5xl font-bold tracking-wide shimmer-text">
                    WELCOME TO
                  </h1>
                  <h1 className="text-5xl md:text-6xl font-black tracking-widest shimmer-text mt-1">
                    PAYMENT LANN
                  </h1>
                  <motion.div
                    className="mt-4 h-0.5 gold-gradient mx-auto rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Loading dots */}
            <AnimatePresence>
              {phase === "text" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.5, duration: 0.3 }}
                  className="flex gap-2 mt-2"
                >
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-amber-400"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom brand */}
          <motion.p
            className="absolute bottom-8 text-xs text-white/20 tracking-widest uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
          >
            Payment LANN &copy; 2025
          </motion.p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
