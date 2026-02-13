import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import FloatingParticles from "./FloatingParticles";
import BackButton from "./BackButton";
import { RainingEmojis } from "./FullScreenMessage";

interface ValentineFinaleProps {
  onBack: () => void;
}

type FinalePhase = "hinge" | "message" | "ask" | "yes";

interface ChatMessage {
  text: string;
  sender: "me" | "her";
  delay: number;
}

const chatMessages: ChatMessage[] = [
  { text: "I like heavy-lidded eyes", sender: "her", delay: 0.8 },
  { text: "Fancy way of saying lazy 😴", sender: "me", delay: 3 },
  { text: "Don't expose me like this 😭", sender: "her", delay: 5.2 },
];

const messageBlocks = [
  "And somehow…\nfrom that random chat on Hinge,\nwe reached here.",
  "I don't want dramatic promises.\nI don't want cinematic speeches.",
  "I just want to keep choosing you.",
  "In fruit aisles.\nIn chocolate wrappers.\nIn puppy cafés.\nIn chawal experiments.",
  "So…\nproperly this time.",
];

const TypingIndicator = () => (
  <div className="flex items-center gap-1 px-3 sm:px-4 py-2.5 sm:py-3">
    <motion.span
      className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-400"
      animate={{ opacity: [0.3, 1, 0.3] }}
      transition={{ duration: 0.8, repeat: Infinity, delay: 0 }}
    />
    <motion.span
      className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-400"
      animate={{ opacity: [0.3, 1, 0.3] }}
      transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
    />
    <motion.span
      className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-400"
      animate={{ opacity: [0.3, 1, 0.3] }}
      transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}
    />
  </div>
);

const ValentineFinale = ({ onBack }: ValentineFinaleProps) => {
  const [phase, setPhase] = useState<FinalePhase>("hinge");
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [visibleMessages, setVisibleMessages] = useState<number[]>([]);
  const [typingFor, setTypingFor] = useState<number | null>(null);

  useEffect(() => {
    if (phase !== "hinge") return;

    const timeouts: ReturnType<typeof setTimeout>[] = [];

    chatMessages.forEach((msg, i) => {
      timeouts.push(
        setTimeout(() => {
          setTypingFor(i);
        }, msg.delay * 1000)
      );
      timeouts.push(
        setTimeout(() => {
          setTypingFor(null);
          setVisibleMessages((prev) => [...prev, i]);
        }, (msg.delay + 1.2) * 1000)
      );
    });

    return () => timeouts.forEach(clearTimeout);
  }, [phase]);

  const handleNo = () => {
    setNoPos({
      x: (Math.random() - 0.5) * 180,
      y: (Math.random() - 0.5) * 180,
    });
  };

  const lastMessageTime =
    chatMessages[chatMessages.length - 1].delay + 1.2 + 0.5;

  return (
    <div className="page-valentine min-h-screen relative overflow-hidden flex items-center justify-center px-4 py-10 sm:p-6">
      <FloatingParticles />
      {phase === "hinge" && <BackButton onClick={onBack} />}

      <div className="relative z-10 text-center w-full max-w-sm sm:max-w-md">
        {/* CHAT UI */}
        {phase === "hinge" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3 sm:space-y-4"
          >
            <h1 className="font-script text-2xl sm:text-3xl md:text-4xl text-foreground mb-3 sm:mb-4">
              💌 How It Started
            </h1>

            {/* Phone mockup */}
            <div className="mx-auto w-full max-w-xs sm:max-w-sm">
              <div className="rounded-[1.5rem] sm:rounded-[2rem] border-2 sm:border-[3px] border-gray-300 bg-gray-50 shadow-xl overflow-hidden">
                {/* Phone top bar */}
                <div className="bg-gray-100 px-4 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between border-b border-gray-200">
                  <span className="text-[10px] sm:text-xs text-gray-500 font-semibold">Hinge</span>
                  <div className="w-12 sm:w-16 h-1 sm:h-1.5 rounded-full bg-gray-300" />
                  <span className="text-[10px] sm:text-xs text-gray-500">💚</span>
                </div>

                {/* Chat area */}
                <div className="px-3 sm:px-4 py-4 sm:py-5 min-h-[220px] sm:min-h-[280px] flex flex-col justify-end gap-2.5 sm:gap-3 bg-white">
                  {chatMessages.map((msg, i) => (
                    <div key={i}>
                      {visibleMessages.includes(i) ? (
                        <motion.div
                          initial={{
                            opacity: 0,
                            x: msg.sender === "me" ? 40 : -40,
                          }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 25,
                          }}
                          className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[80%] px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-medium ${
                              msg.sender === "me"
                                ? "bg-green-500 text-white rounded-br-sm"
                                : "bg-blue-500 text-white rounded-bl-sm"
                            }`}
                          >
                            {msg.text}
                          </div>
                        </motion.div>
                      ) : typingFor === i ? (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`rounded-2xl ${
                              msg.sender === "me"
                                ? "bg-green-100 rounded-br-sm"
                                : "bg-blue-100 rounded-bl-sm"
                            }`}
                          >
                            <TypingIndicator />
                          </div>
                        </motion.div>
                      ) : null}
                    </div>
                  ))}
                </div>

                {/* Phone bottom bar */}
                <div className="bg-gray-100 px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-2 border-t border-gray-200">
                  <div className="flex-1 bg-white rounded-full px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-xs text-gray-400 border border-gray-200">
                    Type a message...
                  </div>
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-green-500 flex items-center justify-center">
                    <span className="text-white text-[10px] sm:text-xs">↑</span>
                  </div>
                </div>
              </div>
            </div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: lastMessageTime }}
              onClick={() => setPhase("message")}
              className="btn-primary mt-4 sm:mt-6"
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
            className="space-y-4 sm:space-y-5"
          >
            {messageBlocks.map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 1, duration: 0.8 }}
                className="text-base sm:text-lg md:text-xl text-foreground leading-relaxed whitespace-pre-line font-medium"
              >
                {text}
              </motion.p>
            ))}

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 5.5 }}
              onClick={() => setPhase("ask")}
              className="btn-primary mt-6 sm:mt-8 text-base sm:text-lg"
            >
              ❤️
            </motion.button>
          </motion.div>
        )}

        {/* FINAL ASK */}
        {phase === "ask" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            <h1 className="font-script text-4xl sm:text-5xl md:text-7xl text-foreground leading-tight">
              Will you be my Valentine?
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg">
              properly this time ❤️
            </p>
            <div className="flex gap-4 sm:gap-6 justify-center items-center relative min-h-[70px] sm:min-h-[80px]">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPhase("yes")}
                className="btn-primary text-lg sm:text-xl px-8 sm:px-12 py-3 sm:py-4"
              >
                ❤️ Yes
              </motion.button>
              <motion.button
                animate={{ x: noPos.x, y: noPos.y }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onClick={handleNo}
                className="btn-soft text-lg sm:text-xl px-8 sm:px-12 py-3 sm:py-4"
              >
                💔 No
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* CELEBRATION */}
        {phase === "yes" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4 sm:space-y-6"
          >
            <RainingEmojis
              emojis={["❤️", "🌿", "🍀", "✨", "💐", "🌸", "🤍", "🌹"]}
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [1, 1.15, 1] }}
              transition={{
                scale: {
                  duration: 0.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                type: "spring",
                stiffness: 200,
              }}
              className="text-7xl sm:text-8xl md:text-9xl mb-4 sm:mb-6"
            >
              ❤️
            </motion.div>
            <h2 className="font-script text-3xl sm:text-4xl md:text-6xl text-shimmer">
              Finally.
            </h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-sm mx-auto"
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
