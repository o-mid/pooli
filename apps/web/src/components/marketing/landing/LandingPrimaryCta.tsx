import Link from "next/link";
import type { ReactNode } from "react";
import { ShineBorder } from "@/components/motion/ShineBorder";

/** Filled primary. Shine runs on hover/focus only (see .lp-shine-host). */
export function LandingPrimaryCta({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className="lp-shine-host">
      <ShineBorder />
      <Link className={["btn btn-primary", className].filter(Boolean).join(" ")} href={href}>
        {children}
      </Link>
    </span>
  );
}
