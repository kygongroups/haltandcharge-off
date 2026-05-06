import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const LOGO = "https://customer-assets.emergentagent.com/job_2f9dd385-cbe8-4e64-8d0d-0b7281bdf415/artifacts/17ohlebd_Halt_Charger_Logo.jpg";

export default function LoadingScreen({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          data-testid="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.83, 0, 0.17, 1] }}
          className="fixed inset-0 z-[100] bg-ink flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Grid background */}
          <div className="absolute inset-0 bg-cyber-grid opacity-60" />
          {/* Radial glow */}
          <div className="absolute inset-0 bg-radial-fade opacity-40" />

          {/* Scan line */}
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: "120vh" }}
            transition={{ duration: 2.4, ease: "linear" }}
            className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-neon to-transparent shadow-[0_0_24px_#00FF66]"
          />

          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-44 h-44 md:w-56 md:h-56"
            >
              <div className="absolute inset-0 rounded-full bg-neon/10 blur-2xl animate-pulse-glow" />
              <img
                src={LOGO}
                alt="Halt & Charge"
                className="relative w-full h-full object-contain drop-shadow-[0_0_30px_rgba(0,255,102,0.5)]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-10 w-64 md:w-80"
            >
              <div className="flex items-center justify-between text-[10px] tracking-[0.32em] font-mono text-white/60 mb-3">
                <span>INITIALIZING</span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.4 }}
                  className="text-neon"
                >
                  100%
                </motion.span>
              </div>
              <div className="relative h-[2px] bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.8, ease: "easeInOut" }}
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-neon/60 via-neon to-neon shadow-[0_0_18px_#00FF66]"
                />
              </div>
              <p className="mt-4 text-center font-mono text-[10px] tracking-[0.32em] text-white/40">
                REDEFINING THE WAY YOU RECHARGE
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
