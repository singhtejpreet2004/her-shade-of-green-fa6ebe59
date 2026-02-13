import { useState } from "react";
import { motion } from "framer-motion";
import FloatingParticles from "./FloatingParticles";
import BackButton from "./BackButton";
import { RainingEmojis } from "./FullScreenMessage";

interface ValentineFinaleProps {
  onBack: () => void;
}

type FinalePhase = "hinge" | "message" | "ask" | "yes";

const messageBlocks = [
  "And somehow…\nfrom that random chat on Hinge,\nwe reached here.",
  "I don't want dramatic promises.\nI don't want cinematic speeches.",
  "I just want to keep choosing you.",
  "In fruit aisles.\nIn chocolate wrappers.\nIn puppy cafés.\nIn chawal experiments.",
  "So…\nproperly this time.",
];

const ValentineFinale = ({ onBack }: ValentineFinaleProps) => {
  const [phase, setPhase] = useState<FinalePhase>("hinge");
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  const handleNo = () => {
    setNoPos({
      x: (Math.random() - 0.5) * 220,
      y: (Math.random() - 0.5) * 220,
    });
  };

  return (
    <div className="page-valentine min-h-screen relative overflow-hidden flex items-center justify-center p-6">
      <FloatingParticles />
      {phase === "hinge" && <BackButton onClick={onBack} />}

      <div className="relative z-10 text-center max-w-md w-full">
        {/* HINGE UI */}
        {phase === "hinge" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-5"
          >
            <h1 className="font-script text-3xl md:text-4xl text-foreground mb-6">
              💌 How It Started
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="hinge-card text-left"
            >
              <div className="hinge-prompt-bar">Her Prompt</div>
              <div className="hinge-answer text-lg font-medium">
                I like heavy-lidded eyes
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
              className="hinge-card text-left"
            >
              <div className="hinge-prompt-bar">Your Reply</div>
              <div className="hinge-answer text-lg font-medium">
                Fancy way of saying lazy 😴
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.1 }}
              className="hinge-card text-left"
            >
              <div className="hinge-prompt-bar">Her Response</div>
              <div className="hinge-answer text-lg font-medium">
                Don't expose me like this 😭
              </div>
            </motion.div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.2 }}
              onClick={() => setPhase("message")}
              className="btn-primary mt-6"
            >
              Continue →
            </motion.button>
          </motion.div>
        )}

        {/* EMOTIONAL MESSAGE */}
        {phase === "message" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-5"
          >
            {messageBlocks.map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 1, duration: 0.8 }}
                className="text-lg md:text-xl text-foreground leading-relaxed whitespace-pre-line font-medium"
              >
                {text}
              </motion.p>
            ))}

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 5.5 }}
              onClick={() => setPhase("ask")}
              className="btn-primary mt-8 text-lg"
            >
              💚
            </motion.button>
          </motion.div>
        )}

        {/* FINAL ASK */}
        {phase === "ask" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h1 className="font-script text-5xl md:text-7xl text-foreground leading-tight">
              Will you be my Valentine?
            </h1>
            <p className="text-muted-foreground text-lg">
              properly this time 💚
            </p>
            <div className="flex gap-6 justify-center items-center relative min-h-[80px]">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPhase("yes")}
                className="btn-primary text-xl px-12 py-4"
              >
                💚 Yes
              </motion.button>
              <motion.button
                animate={{ x: noPos.x, y: noPos.y }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onClick={handleNo}
                className="btn-soft text-xl px-12 py-4"
              >
                🌱 No
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* CELEBRATION */}
        {phase === "yes" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <RainingEmojis
              emojis={["💚", "🌿", "🍀", "✨", "💐", "🌸", "🤍", "🌹"]}
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="text-8xl md:text-9xl mb-6"
            >
              💚
            </motion.div>
            <h2 className="font-script text-4xl md:text-6xl text-shimmer">
              Finally. 🌿
            </h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-lg text-muted-foreground leading-relaxed max-w-sm mx-auto"
            >
              From heavy-lidded eyes to here.
              <br />
              Every random chat. Every inside joke.
              <br />
              It was always going to be you.
            </motion.p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ValentineFinale;
