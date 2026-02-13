import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FloatingParticles from "./FloatingParticles";
import TypewriterText from "./TypewriterText";

interface SoftWarningProps {
  onNext: () => void;
}

const warningText = `This website may contain:

• Unnecessary emotional build-up
• Selective memory usage
• One boy who is slightly too fond of you`;

const SoftWarning = ({ onNext }: SoftWarningProps) => {
  const [showButton, setShowButton] = useState(false);

  const handleComplete = useCallback(() => setShowButton(true), []);

  return (
    <div className="page-warning min-h-screen relative overflow-hidden flex items-center justify-center px-5 py-10">
      <FloatingParticles />

      <div className="relative z-10 text-center w-full max-w-sm sm:max-w-md">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="text-xl sm:text-2xl md:text-3xl font-script text-foreground mb-6 sm:mb-8"
        >
          🚨 Before You Continue 🚨
        </motion.h2>

        <div className="text-left mb-8 sm:mb-10 text-sm sm:text-base">
          <TypewriterText
            text={warningText}
            speed={35}
            onComplete={handleComplete}
          />
        </div>

        <AnimatePresence>
          {showButton && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="btn-primary text-base sm:text-lg"
              onClick={onNext}
            >
              🤍 Proceed Anyway
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SoftWarning;
