"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  DollarSign,
  Ticket,
  Compass,
  FileText,
  Wallet,
  Settings,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n, LanguageSwitcher } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/client";

export default function CreatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useI18n();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  const sidebarLinks = [
    { href: "/creator", label: t("creator.nav.dashboard"), icon: LayoutDashboard },
    { href: "/creator/earnings", label: t("creator.nav.earnings"), icon: DollarSign },
    { href: "/creator/codes", label: t("creator.nav.codes"), icon: Ticket },
    { href: "/creator/programs", label: t("creator.nav.programs"), icon: Compass },
    { href: "/creator/content", label: t("creator.nav.content"), icon: FileText },
    { href: "/creator/payouts", label: t("creator.nav.payouts"), icon: Wallet },
    { href: "/creator/settings", label: t("creator.nav.settings"), icon: Settings },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 flex flex-col bg-gradient-to-b from-[#4f46e5] to-[#7c3aed] text-white shrink-0">
        {/* Logo */}
        <div className="px-6 py-6">
          <h1 className="text-2xl font-bold tracking-tight leading-tight">Plus</h1>
          <p className="text-[9px] text-indigo-200/50 -mt-0.5">Powered by Aplus Japan</p>
          <p className="text-sm text-indigo-200 mt-1">Creator Hub</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 space-y-1">
          {sidebarLinks.map((link) => {
            const isActive =
              link.href === "/creator"
                ? pathname === "/creator"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-white/20 text-white"
                    : "text-indigo-100 hover:bg-white/10 hover:text-white"
                )}
              >
                <link.icon className="h-5 w-5" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Creator info */}
        <div className="px-4 py-3 border-t border-white/20 space-y-2">
          <div className="px-1">
            <LanguageSwitcher className="text-indigo-100 border-white/30" />
          </div>
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">
              C
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Creator</p>
              <p className="text-[10px] text-indigo-200/70 truncate">Creator</p>
            </div>
            <button onClick={handleLogout} className="text-indigo-200 hover:text-white">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto bg-gray-50/50">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
