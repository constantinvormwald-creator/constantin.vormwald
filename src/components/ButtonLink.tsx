import Link from "next/link";
import type { LinkProps } from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = LinkProps & {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "quiet";
};

const variants = {
  primary:
    "border-forest bg-forest text-bone hover:border-dusk hover:bg-dusk",
  secondary:
    "border-clay bg-transparent text-ink hover:bg-clay hover:text-bone",
  quiet:
    "border-line bg-paper text-ink hover:border-forest hover:bg-sand"
};

export function ButtonLink({
  children,
  className = "",
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      {...props}
      className={`inline-flex min-h-11 items-center justify-center rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
