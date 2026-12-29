import type { ReactNode } from "react";

type Props = { href: string; children: ReactNode; variant?: "solid" | "glass"; size?: "sm" | "md"; className?: string; onClick?: () => void };

const styles = {
  solid: "bg-soft text-ink hover:bg-white hover:shadow-[0_0_0_5px_rgb(143_220_255/0.16),0_14px_44px_-10px_rgb(47_107_255/0.75)]",
  glass: "border border-white/20 bg-white/[0.06] text-soft backdrop-blur-md hover:border-white/45 hover:bg-white/[0.12]",
};

export function PillLink({ href, children, variant = "solid", size = "md", className = "", onClick }: Props) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-full font-medium tracking-tight transition-[background-color,border-color,box-shadow,scale] duration-300 active:scale-[0.97] ${size === "sm" ? "min-h-10 px-5 text-[0.875rem]" : "min-h-13 px-7 text-[0.98rem]"} ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
