"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/BrandMark";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Sheet } from "@/components/ui/Sheet";
import { useLocale, useT } from "@/i18n/LocaleProvider";
import { api } from "@/lib/api";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  const t = useT();
  const { locale } = useLocale();
  const m = t.marketing.nav;
  const [menuOpen, setMenuOpen] = useState(false);
  const [authed, setAuthed] = useState<boolean | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    api<{ user?: { id?: string } }>("/api/v1/me")
      .then(() => setAuthed(true))
      .catch(() => setAuthed(false));
  }, []);

  const navLinks = (
    <>
      <Link href="/#how-it-works" onClick={() => setMenuOpen(false)}>{m.howItWorks}</Link>
      <Link href="/faq" onClick={() => setMenuOpen(false)}>{m.faq}</Link>
      <Link href="/about" onClick={() => setMenuOpen(false)}>{m.about}</Link>
    </>
  );

  return (
    <div className="lp-chrome">
      <header className="marketing-header lp-header">
        <div className="lp-header-bar">
          <Link href="/" className="marketing-logo">
            <BrandMark localeHint={locale} size={32} />
          </Link>
          <nav className="marketing-nav desktop-only" aria-label="Primary">
            {navLinks}
          </nav>
          <div className="marketing-header-actions">
            <LanguageSwitch />
            <span className="desktop-only">
              <ThemeToggle />
            </span>
            <Link className="btn btn-ghost desktop-only" href={authed ? "/app" : "/login"}>
              {authed ? t.openPooli : m.signIn}
            </Link>
            <Link className="btn btn-ghost desktop-only" href="/register">
              {m.createAccount}
            </Link>
            <motion.button
              type="button"
              className="btn btn-secondary mobile-only marketing-menu-btn"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.12 }}
            >
              {m.menu}
            </motion.button>
          </div>
        </div>
      </header>
      <Sheet open={menuOpen} onClose={() => setMenuOpen(false)} title={m.menu} labelledBy="marketing-menu-title">
        <nav className="marketing-mobile-nav" aria-label="Mobile">
          <ThemeToggle />
          {navLinks}
          <Link className="btn btn-secondary" href={authed ? "/app" : "/login"} onClick={() => setMenuOpen(false)}>
            {authed ? t.openPooli : m.signIn}
          </Link>
          <Link className="btn btn-primary" href="/register" onClick={() => setMenuOpen(false)}>
            {m.createAccount}
          </Link>
        </nav>
      </Sheet>
    </div>
  );
}
