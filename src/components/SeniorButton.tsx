import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SeniorButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  onClick?: () => void;
}

const SeniorButton = ({ children, variant = "primary", className, onClick }: SeniorButtonProps) => {
  if (variant === "ghost") {
    return (
      <motion.button
        whileHover={{ x: 4 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={onClick}
        className={cn(
          "text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-2",
          className
        )}
      >
        {children}
      </motion.button>
    );
  }

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      className={cn(
        "px-6 py-3 bg-foreground text-background font-medium rounded-full text-sm transition-shadow hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]",
        className
      )}
    >
      {children}
    </motion.button>
  );
};

export default SeniorButton;
