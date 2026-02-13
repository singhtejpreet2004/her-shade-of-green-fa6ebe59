import { useMemo } from "react";
import { motion } from "framer-motion";
import FloatingParticles from "./FloatingParticles";
import BackButton from "./BackButton";

interface KissDayProps {
  onNext: () => void;
  onBack: () => void;
}

const textBlocks = [
  "Not the dramatic movie kind.",
  "The forehead kind.\nThe \"I'm proud of you\" kind.\nThe \"you did good today\" kind.\nThe \"you're safe with me\" kind.",
  "No fireworks.\nJust warmth.",
];

const KissDay = ({ onNext, onBack }: KissDayProps) => {
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        left: (i * 5.8 + 2) % 96,
        top: (i * 6.2 + 3) % 94,
        delay: i * 0.4,
        duration: 4 + (i % 4) * 1.5,
        size: 4 + (i % 3) * 2,
      })),
    []
  );

  return (
    <div className="page-kiss min-h-screen relative overflow-hidden flex items-center justify-center px-5 py-10 sm:p-6">
      <FloatingParticles />
      <BackButton onClick={onBack} />

      {/* Glowing dots */}
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full animate-float pointer-events-none"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: "hsl(var(--primary) / 0.25)",
            left: `${p.left}%`,
            top: `${p.top}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            filter: "blur(1px)",
          }}
        />
      ))}

      <div className="relative z-10 text-center w-full max-w-sm sm:max-w-md">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="font-script text-3xl sm:text-4xl md:text-5xl text-foreground mb-8 sm:mb-10"
        >
          💋 Kiss Day
        </motion.h1>

        {textBlocks.map((text, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + i * 1.3, duration: 0.8 }}
            className="text-base sm:text-lg md:text-xl text-foreground mb-5 sm:mb-6 leading-relaxed whitespace-pre-line font-medium"
          >
            {text}
          </motion.p>
        ))}

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 5 }}
          onClick={onNext}
          className="btn-primary mt-4 sm:mt-6 text-base sm:text-lg"
        >
          One last thing… 💌
        </motion.button>
      </div>
    </div>
  );
};

export default KissDay;
