import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FloatingParticles from "./FloatingParticles";
import BackButton from "./BackButton";
import FullScreenMessage from "./FullScreenMessage";

export interface Item {
  name: string;
  emoji: string;
}

interface DayPageProps {
  pageBg: string;
  title: string;
  subtitle: string;
  items: Item[];
  specialItem?: string;
  anyItemTriggers?: boolean;
  message: string;
  nextLabel: string;
  onNext: () => void;
  onBack: () => void;
  rainingEmojis: string[];
}

type Phase = "browse" | "shake" | "fall" | "message";

const DayPage = ({
  pageBg,
  title,
  subtitle,
  items,
  specialItem,
  anyItemTriggers,
  message,
  nextLabel,
  onNext,
  onBack,
  rainingEmojis,
}: DayPageProps) => {
  const [phase, setPhase] = useState<Phase>("browse");
  const [wrongItem, setWrongItem] = useState<string | null>(null);

  const handleClick = (item: Item) => {
    if (phase !== "browse") return;

    if (anyItemTriggers || item.name === specialItem) {
      setPhase("shake");
      setTimeout(() => setPhase("fall"), 600);
      setTimeout(() => setPhase("message"), 1500);
    } else {
      setWrongItem(item.name);
      setTimeout(() => setWrongItem(null), 700);
    }
  };

  const getItemAnimation = (i: number) => {
    if (phase === "shake") {
      return {
        x: [0, -8, 8, -4, 4, 0],
        rotate: [0, -3, 3, -1, 1, 0],
      };
    }
    if (phase === "fall") {
      return {
        y: 900,
        rotate: ((i % 3) - 1) * 25,
        opacity: 0,
      };
    }
    return { opacity: 1, y: 0 };
  };

  const getItemTransition = (i: number) => {
    if (phase === "shake") return { duration: 0.5 };
    if (phase === "fall")
      return { duration: 0.7, delay: i * 0.04, ease: "easeIn" as const };
    return { delay: 0.3 + i * 0.07, duration: 0.5 };
  };

  return (
    <div
      className={`${pageBg} min-h-screen relative overflow-hidden flex flex-col items-center justify-center px-4 sm:px-6 py-16 sm:py-20`}
    >
      <FloatingParticles />
      {phase !== "message" && <BackButton onClick={onBack} />}

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-script text-3xl sm:text-4xl md:text-5xl text-foreground mb-1 sm:mb-2 text-center"
      >
        {title}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-muted-foreground mb-6 sm:mb-8 text-center max-w-sm text-xs sm:text-sm md:text-base"
      >
        {subtitle}
      </motion.p>

      {phase !== "message" && (
        <motion.div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3 md:gap-4 max-w-2xl w-full">
          {items.map((item, i) => (
            <motion.div
              key={item.name}
              className={`item-card ${wrongItem === item.name ? "animate-shake" : ""}`}
              onClick={() => handleClick(item)}
              initial={{ opacity: 0, y: 30 }}
              animate={getItemAnimation(i)}
              transition={getItemTransition(i)}
              whileHover={
                phase === "browse"
                  ? { y: -6, scale: 1.04 }
                  : {}
              }
            >
              <span className="text-2xl sm:text-3xl md:text-4xl">{item.emoji}</span>
              <span className="text-[10px] sm:text-xs md:text-sm font-semibold text-foreground text-center leading-tight">
                {item.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      )}

      <AnimatePresence>
        {wrongItem && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-xs sm:text-sm text-muted-foreground mt-3 sm:mt-4 font-medium"
          >
            hmm… try another one 💚
          </motion.p>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase === "message" && (
          <FullScreenMessage
            message={message}
            nextLabel={nextLabel}
            onNext={onNext}
            rainingEmojis={rainingEmojis}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default DayPage;
