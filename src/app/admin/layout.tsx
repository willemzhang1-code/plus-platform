"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Building2, Users, Receipt, LogOut } from "lucide-react";
import { useI18n, LanguageSwitcher } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/client";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useI18n();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  const navItems = [
    { href: "/admin", label: t("admin.nav.dashboard"), icon: LayoutDashboard },
    { href: "/admin/clients", label: t("admin.nav.clients"), icon: Building2 },
    { href: "/admin/creators", label: t("admin.nav.creators"), icon: Users },
    { href: "/admin/billing", label: t("admin.nav.billing"), icon: Receipt },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      <aside className="w-60 flex flex-col bg-ink-alt border-r border-ink-line shrink-0">
        <div className="px-6 py-5 border-b border-ink-line">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_12px_rgba(52,211,153,0.6)]" />
            <div className="flex flex-col leading-none">
              <span className="text-foreground text-xl font-medium tracking-tight font-[family-name:var(--font-fraunces)]">
                Plus
              </span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.18em] text-text-dim">
                {t("admin.title")}
              </span>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  isActive
                    ? "bg-mint-dim/60 text-mint border border-mint/30"
                    : "text-text-mid hover:bg-ink-card hover:text-foreground border border-transparent"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="px-3 py-4 border-t border-ink-line space-y-3">
          <div className="px-3">
            <LanguageSwitcher />
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-text-mid hover:text-mint hover:bg-ink-card w-full transition-colors"
          >
            <LogOut className="w-4 h-4" />
            {t("auth.logout")}
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto bg-background">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
