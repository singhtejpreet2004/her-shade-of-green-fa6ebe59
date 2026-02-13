import { useState } from "react";
import { motion } from "framer-motion";
import FloatingParticles from "./FloatingParticles";

interface TheTrapProps {
  onNext: () => void;
}

type TrapState = "ask" | "yes" | "redirect" | "no";

const TheTrap = ({ onNext }: TheTrapProps) => {
  const [state, setState] = useState<TrapState>("ask");

  const handleYes = () => {
    setState("yes");
    setTimeout(() => setState("redirect"), 3000);
  };

  return (
    <div className="page-trap min-h-screen relative overflow-hidden flex items-center justify-center p-6">
      <FloatingParticles />

      {/* Subtle heartbeat */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-44 h-44 rounded-full animate-heartbeat"
          style={{ background: "hsl(var(--primary) / 0.1)" }}
        />
      </div>

      <div className="relative z-10 text-center max-w-md">
        {state === "ask" && (
          <>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-script text-5xl md:text-6xl text-foreground mb-10"
            >
              Will you be my Valentine?
            </motion.h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex gap-5 justify-center"
            >
              <button onClick={handleYes} className="btn-primary text-lg px-10">
                💚 Yes
              </button>
              <button
                onClick={() => setState("no")}
                className="btn-soft text-lg px-10"
              >
                🌱 No
              </button>
            </motion.div>
          </>
        )}

        {state === "yes" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3"
          >
            <p className="text-2xl text-foreground font-medium">Oh.</p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-2xl text-foreground font-medium"
            >
              Okay.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
              className="text-2xl text-foreground font-medium"
            >
              Thanks.
            </motion.p>
          </motion.div>
        )}

        {state === "redirect" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-5"
          >
            <p className="text-lg text-foreground leading-relaxed">
              You really thought I'd ask you this normally?
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-lg text-foreground leading-relaxed font-semibold"
            >
              Meri jaan… you're not basic.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="text-lg text-foreground leading-relaxed"
            >
              So this won't be basic.
            </motion.p>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              onClick={onNext}
              className="btn-primary mt-6 text-lg"
            >
              Let me do this properly 💚
            </motion.button>
          </motion.div>
        )}

        {state === "no" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <span className="text-7xl block mb-4">🥺</span>
            <p className="text-xl text-foreground">That hurt.</p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-foreground"
            >
              But respectfully…
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-xl text-foreground font-bold"
            >
              I disagree.
            </motion.p>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              onClick={() => setState("ask")}
              className="btn-primary mt-6 animate-shake"
            >
              Retry (because I like you too much)
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default TheTrap;
