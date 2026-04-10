"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useI18n, LanguageSwitcher } from "@/lib/i18n";

function BrandMark({ size = "md" }: { size?: "sm" | "md" }) {
  const wordSize = size === "md" ? "text-2xl" : "text-xl";
  return (
    <div className="flex flex-col leading-none">
      <div className="flex items-baseline gap-1.5">
        <span className={`${wordSize} font-semibold tracking-tight text-foreground font-[family-name:var(--font-fraunces)]`}>
          Plus
        </span>
        <span className="h-1 w-1 rounded-full bg-mint" />
      </div>
      <span className="mt-1 text-[9px] uppercase tracking-[0.18em] text-text-dim">
        link thousands of KOC to revenue
      </span>
    </div>
  );
}

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useI18n();

  const navLinks = [
    { href: "/", label: t("marketing.nav.home") },
    { href: "/about", label: t("marketing.nav.about") },
    { href: "/pricing", label: t("marketing.nav.pricing") },
    { href: "/contact", label: t("marketing.nav.contact") },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-ink-line bg-ink/80 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex">
            <BrandMark />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-10 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-text-mid transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <LanguageSwitcher className="text-text-mid hover:text-foreground" />
            <Button
              variant="ghost"
              render={<Link href="/login" />}
              className="text-text-mid hover:text-foreground hover:bg-ink-card"
            >
              {t("marketing.nav.login")}
            </Button>
            <Button
              render={<Link href="/contact" />}
              className="bg-mint text-ink hover:bg-mint-bright font-medium"
            >
              {t("marketing.nav.requestDemo")}
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="border-t border-ink-line bg-ink-alt px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-text-mid"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 flex flex-col gap-2">
                <LanguageSwitcher className="text-text-mid" />
                <Button
                  variant="outline"
                  render={<Link href="/login" />}
                  className="border-ink-line text-foreground hover:bg-ink-card"
                >
                  {t("marketing.nav.login")}
                </Button>
                <Button
                  render={<Link href="/contact" />}
                  className="bg-mint text-ink hover:bg-mint-bright"
                >
                  {t("marketing.nav.requestDemo")}
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Page content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-ink-line bg-ink-alt">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <Link href="/" className="flex">
                <BrandMark size="sm" />
              </Link>
              <p className="mt-5 text-sm text-text-mute leading-relaxed max-w-xs">
                {t("marketing.footer.desc")}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-text-dim">{t("marketing.footer.product")}</h3>
              <ul className="mt-4 space-y-3">
                <li><Link href="/pricing" className="text-sm text-text-mid hover:text-mint transition-colors">{t("marketing.nav.pricing")}</Link></li>
                <li><Link href="/contact" className="text-sm text-text-mid hover:text-mint transition-colors">{t("marketing.nav.requestDemo")}</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-text-dim">{t("marketing.footer.company")}</h3>
              <ul className="mt-4 space-y-3">
                <li><Link href="/about" className="text-sm text-text-mid hover:text-mint transition-colors">{t("marketing.footer.about")}</Link></li>
                <li><Link href="/contact" className="text-sm text-text-mid hover:text-mint transition-colors">{t("marketing.footer.contact")}</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-text-dim">{t("marketing.footer.legal")}</h3>
              <ul className="mt-4 space-y-3">
                <li><span className="text-sm text-text-mute">{t("marketing.footer.privacy")}</span></li>
                <li><span className="text-sm text-text-mute">{t("marketing.footer.terms")}</span></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-ink-line pt-8 flex flex-col items-center gap-2">
            <p className="text-center text-xs text-text-dim">
              &copy; {new Date().getFullYear()} {t("marketing.footer.copyright")}
            </p>
            <p className="text-center text-[10px] uppercase tracking-[0.18em] text-text-dim">
              Powered by Aplus Japan
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
