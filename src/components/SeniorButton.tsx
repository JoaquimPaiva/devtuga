import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

interface SeniorButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

const SeniorButton = React.forwardRef<HTMLButtonElement, SeniorButtonProps>(
  ({ children, variant = "primary", className, onClick, type = "button" }, ref) => {
    if (variant === "ghost") {
      return (
        <motion.button
          ref={ref}
          type={type}
          whileHover={{ x: 4 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClick}
          className={cn(
            "text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 px-2",
            className
          )}
        >
          {children}
        </motion.button>
      );
    }

    return (
      <motion.button
        ref={ref}
        type={type}
        whileHover={{ y: -2, boxShadow: "0 0 30px rgba(255,255,255,0.08)" }}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={onClick}
        className={cn(
          "relative px-7 py-3.5 bg-foreground text-primary-foreground font-medium rounded-full text-sm tracking-[-0.01em] transition-all duration-300 overflow-hidden",
          className
        )}
      >
        <span className="relative z-10">{children}</span>
      </motion.button>
    );
  }
);

SeniorButton.displayName = "SeniorButton";

export default SeniorButton;
