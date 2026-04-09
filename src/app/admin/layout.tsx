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
    <div className="flex h-screen overflow-hidden">
      <aside className="w-60 flex flex-col bg-gray-900 text-white shrink-0">
        <div className="px-6 py-5 border-b border-white/10">
          <h1 className="text-xl font-bold tracking-tight leading-tight">Plus</h1>
          <p className="text-[9px] text-gray-600 -mt-0.5">Powered by Aplus Japan</p>
          <p className="text-xs text-gray-400 mt-1">{t("admin.title")}</p>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  isActive ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="px-3 py-4 border-t border-white/10 space-y-3">
          <div className="px-3">
            <LanguageSwitcher className="text-gray-400 border-gray-600" />
          </div>
          <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-gray-400 hover:text-white hover:bg-white/5 w-full">
            <LogOut className="w-4 h-4" />
            {t("auth.logout")}
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto bg-gray-50">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
