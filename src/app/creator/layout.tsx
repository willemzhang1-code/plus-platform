"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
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
import type { User } from "@supabase/supabase-js";

export default function CreatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useI18n();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
  }, []);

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
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      {/* Sidebar */}
      <aside className="w-64 flex flex-col bg-ink-alt border-r border-ink-line shrink-0">
        {/* Logo */}
        <div className="px-6 py-5 border-b border-ink-line">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_12px_rgba(52,211,153,0.6)]" />
            <div className="flex flex-col leading-none">
              <span className="text-foreground text-xl font-medium tracking-tight font-[family-name:var(--font-fraunces)]">
                Plus
              </span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.18em] text-text-dim">
                Creator Hub
              </span>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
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
                  "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                  isActive
                    ? "bg-mint-dim/60 text-mint border border-mint/30"
                    : "text-text-mid hover:bg-ink-card hover:text-foreground border border-transparent"
                )}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Creator info */}
        <div className="px-4 py-3 border-t border-ink-line space-y-3">
          <div className="px-1">
            <LanguageSwitcher />
          </div>
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-mint-dim border border-mint/30 flex items-center justify-center text-sm font-medium text-mint">
              {(user?.user_metadata?.name ?? user?.email ?? "C")[0].toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {user?.user_metadata?.name ?? user?.email ?? "Creator"}
              </p>
              <p className="text-[10px] uppercase tracking-[0.16em] text-text-dim truncate">Creator</p>
            </div>
            <button onClick={handleLogout} className="text-text-mute hover:text-mint transition-colors">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto bg-background">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
