import { useMemo } from "react";
import { motion } from "framer-motion";

interface FullScreenMessageProps {
  message: string;
  nextLabel: string;
  onNext: () => void;
  rainingEmojis?: string[];
}

export const RainingEmojis = ({ emojis }: { emojis: string[] }) => {
  const items = useMemo(
    () =>
      Array.from({ length: 25 }, (_, i) => ({
        emoji: emojis[i % emojis.length],
        left: (i * 4.2 + 1) % 98,
        delay: (i * 0.35) % 6,
        duration: 4 + (i % 5) * 1.2,
        size: 1 + (i % 4) * 0.2,
      })),
    [emojis]
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {items.map((item, i) => (
        <div
          key={i}
          className="absolute rain-item"
          style={{
            left: `${item.left}%`,
            animationDelay: `${item.delay}s`,
            animationDuration: `${item.duration}s`,
            fontSize: `${item.size}rem`,
            top: "-5%",
          }}
        >
          {item.emoji}
        </div>
      ))}
    </div>
  );
};

const FullScreenMessage = ({
  message,
  nextLabel,
  onNext,
  rainingEmojis,
}: FullScreenMessageProps) => {
  const paragraphs = message.split("\n\n");

  return (
    <motion.div
      className="message-overlay fixed inset-0 z-50 flex items-center justify-center px-5 py-10 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {rainingEmojis && <RainingEmojis emojis={rainingEmojis} />}

      <div className="relative z-10 max-w-lg w-full text-center">
        {paragraphs.map((p, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.55, duration: 0.6 }}
            className="text-base sm:text-lg md:text-xl text-foreground mb-4 sm:mb-5 leading-relaxed font-medium whitespace-pre-line"
          >
            {p}
          </motion.p>
        ))}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: paragraphs.length * 0.55 + 0.5 }}
          onClick={onNext}
          className="btn-primary mt-4 sm:mt-6"
        >
          {nextLabel}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default FullScreenMessage;
