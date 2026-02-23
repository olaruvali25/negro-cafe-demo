"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type LuxuryButtonProps = {
  label: string;
  href: string;
  variant?: "gold" | "outline";
  icon?: ReactNode;
  className?: string;
};

export function LuxuryButton({
  label,
  href,
  variant = "gold",
  icon,
  className,
}: LuxuryButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm uppercase tracking-[0.18em] transition-colors";

  const variantStyles =
    variant === "gold"
      ? "border border-[var(--gold-soft)]/55 bg-[linear-gradient(135deg,var(--gold-highlight)_0%,var(--gold)_42%,var(--gold-deep)_100%)] text-[#16120d]"
      : "border border-[var(--gold-soft)] bg-black/30 text-[var(--soft-white)] hover:border-[var(--gold)]";

  return (
    <motion.a
      href={href}
      className={`${baseStyles} ${variantStyles} ${className ?? ""}`}
      whileHover={{
        y: -2,
        boxShadow: "0 0 30px rgba(183, 146, 90, 0.33)",
      }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {label}
      {icon}
    </motion.a>
  );
}
