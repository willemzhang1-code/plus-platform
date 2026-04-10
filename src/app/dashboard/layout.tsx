"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  BarChart3,
  Users,
  Megaphone,
  CreditCard,
  Settings,
  TrendingUp,
  Video,
  UserCheck,
  Layers,
  ChevronDown,
  LogOut,
  Bell,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useI18n, LanguageSwitcher } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/client";

export default function DashboardLayout({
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

  const navItems = [
    {
      label: t("dashboard.nav.overview"),
      href: "/dashboard",
      icon: BarChart3,
    },
    {
      label: t("dashboard.nav.analytics"),
      icon: TrendingUp,
      children: [
        { label: t("dashboard.nav.sales"), href: "/dashboard/analytics/sales", icon: TrendingUp },
        { label: t("dashboard.nav.content"), href: "/dashboard/analytics/content", icon: Video },
      ],
    },
    {
      label: t("dashboard.nav.creators"),
      icon: Users,
      children: [
        { label: t("dashboard.nav.creatorList"), href: "/dashboard/creators", icon: UserCheck },
        { label: t("dashboard.nav.programs"), href: "/dashboard/creators/programs", icon: Layers },
      ],
    },
    {
      label: t("dashboard.nav.campaigns"),
      href: "/dashboard/campaigns",
      icon: Megaphone,
    },
    {
      label: t("dashboard.nav.payments"),
      href: "/dashboard/payments",
      icon: CreditCard,
    },
    {
      label: t("dashboard.nav.settings"),
      href: "/dashboard/settings",
      icon: Settings,
    },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 flex flex-col bg-ink-alt border-r border-ink-line">
        {/* Logo */}
        <div className="px-6 py-5 border-b border-ink-line">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_12px_rgba(52,211,153,0.6)]" />
            <div className="flex flex-col leading-none">
              <span className="text-foreground text-xl font-medium tracking-tight font-[family-name:var(--font-fraunces)]">
                Plus
              </span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.18em] text-text-dim">
                Powered by Aplus Japan
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-1">
          {navItems.map((item) => {
            if (item.children) {
              return (
                <div key={item.label} className="space-y-1 pt-3">
                  <div className="px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-text-dim">
                    {item.label}
                  </div>
                  {item.children.map((child) => {
                    const isActive = pathname === child.href;
                    const Icon = child.icon;
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                          isActive
                            ? "bg-mint-dim/60 text-mint border border-mint/30"
                            : "text-text-mid hover:bg-ink-card hover:text-foreground border border-transparent"
                        )}
                      >
                        <Icon className="w-4 h-4" />
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              );
            }

            const isActive = item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href!);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href!}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  isActive
                    ? "bg-mint-dim/60 text-mint border border-mint/30"
                    : "text-text-mid hover:bg-ink-card hover:text-foreground border border-transparent"
                )}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="px-3 py-3 border-t border-ink-line" />
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-14 flex-shrink-0 border-b border-ink-line bg-ink/80 backdrop-blur-md flex items-center justify-between px-6">
          <div className="text-sm text-text-dim" />
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <button className="text-text-mute hover:text-mint transition-colors">
              <Bell className="w-4 h-4" />
            </button>
            <DropdownMenu>
              <DropdownMenuTrigger render={<button />}>
                <button className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                  <Avatar className="w-7 h-7">
                    <AvatarFallback className="text-xs bg-mint-dim text-mint border border-mint/30">
                      U
                    </AvatarFallback>
                  </Avatar>
                  <ChevronDown className="w-3 h-3 text-text-mute" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem>
                  <Settings className="w-4 h-4 mr-2" />
                  {t("dashboard.nav.settings")}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive" onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  {t("auth.logout")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
