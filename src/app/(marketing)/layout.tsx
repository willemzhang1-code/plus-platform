"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useI18n, LanguageSwitcher } from "@/lib/i18n";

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
    <div className="flex min-h-screen flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex flex-col">
            <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent leading-tight">
              Plus
            </span>
            <span className="text-[9px] text-gray-400 -mt-0.5">Powered by Aplus Japan</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <LanguageSwitcher className="text-gray-600" />
            <Button variant="ghost" render={<Link href="/login" />}>
              {t("marketing.nav.login")}
            </Button>
            <Button render={<Link href="/contact" />} className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700">
              {t("marketing.nav.requestDemo")}
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="border-t bg-white px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-gray-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 flex flex-col gap-2">
                <LanguageSwitcher />
                <Button variant="outline" render={<Link href="/login" />}>
                  {t("marketing.nav.login")}
                </Button>
                <Button render={<Link href="/contact" />} className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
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
      <footer className="border-t bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <Link href="/" className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent leading-tight">
                  Plus
                </span>
                <span className="text-[9px] text-gray-400">Powered by Aplus Japan</span>
              </Link>
              <p className="mt-3 text-sm text-gray-500">
                {t("marketing.footer.desc")}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900">{t("marketing.footer.product")}</h3>
              <ul className="mt-3 space-y-2">
                <li><Link href="/pricing" className="text-sm text-gray-500 hover:text-gray-700">{t("marketing.nav.pricing")}</Link></li>
                <li><Link href="/contact" className="text-sm text-gray-500 hover:text-gray-700">{t("marketing.nav.requestDemo")}</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900">{t("marketing.footer.company")}</h3>
              <ul className="mt-3 space-y-2">
                <li><Link href="/about" className="text-sm text-gray-500 hover:text-gray-700">{t("marketing.footer.about")}</Link></li>
                <li><Link href="/contact" className="text-sm text-gray-500 hover:text-gray-700">{t("marketing.footer.contact")}</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900">{t("marketing.footer.legal")}</h3>
              <ul className="mt-3 space-y-2">
                <li><span className="text-sm text-gray-500">{t("marketing.footer.privacy")}</span></li>
                <li><span className="text-sm text-gray-500">{t("marketing.footer.terms")}</span></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t pt-8 flex flex-col items-center gap-2">
            <p className="text-center text-sm text-gray-400">
              &copy; {new Date().getFullYear()} {t("marketing.footer.copyright")}
            </p>
            <p className="text-center text-xs text-gray-300">
              Powered by Aplus Japan
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
