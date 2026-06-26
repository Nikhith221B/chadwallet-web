import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({
  className,
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition disabled:opacity-50",
        variant === "primary" &&
          "bg-[#39ff14] text-black hover:bg-[#2ee010]",
        variant === "secondary" &&
          "border border-white/20 text-white hover:border-[#39ff14]/50",
        variant === "ghost" && "text-zinc-300 hover:text-white",
        className,
      )}
      {...props}
    />
  );
}
