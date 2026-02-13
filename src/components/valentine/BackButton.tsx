import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

interface BackButtonProps {
  onClick: () => void;
}

const BackButton = ({ onClick }: BackButtonProps) => (
  <motion.button
    className="fixed top-5 left-5 z-40 w-10 h-10 rounded-full flex items-center justify-center item-card !p-0 !gap-0"
    onClick={onClick}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.5 }}
  >
    <ArrowLeft className="w-5 h-5 text-foreground" />
  </motion.button>
);

export default BackButton;
