"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Building2, Users, UserCheck, DollarSign, TrendingUp } from "lucide-react";
import { mockAdminStats } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";

function fmt(v: number) {
  return `$${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function AdminDashboard() {
  const { t } = useI18n();

  const cards = [
    { title: t("admin.totalClients"), value: String(mockAdminStats.totalClients), sub: `${mockAdminStats.activeClients} ${t("campaigns.active").toLowerCase()}`, icon: Building2, color: "text-mint", bg: "bg-mint-dim/40 border border-mint/30" },
    { title: t("admin.totalCreators"), value: String(mockAdminStats.totalCreators), sub: `${mockAdminStats.pendingCreators} ${t("admin.pendingReview")}`, icon: Users, color: "text-mint", bg: "bg-mint-dim/40 border border-mint/30" },
    { title: t("admin.approvedCreators"), value: String(mockAdminStats.approvedCreators), sub: `${mockAdminStats.rejectedCreators} ${t("admin.rejected")}`, icon: UserCheck, color: "text-mint", bg: "bg-mint-dim/40 border border-mint/30" },
    { title: t("admin.monthlyRevenue"), value: fmt(mockAdminStats.monthlyRevenue), sub: t("creator.thisMonth"), icon: TrendingUp, color: "text-mint", bg: "bg-mint-dim/40 border border-mint/30", primary: true },
    { title: t("admin.totalServiceFees"), value: fmt(mockAdminStats.totalServiceFees), sub: t("sales.lifetime"), icon: DollarSign, color: "text-mint", bg: "bg-mint-dim/40 border border-mint/30" },
    { title: t("admin.totalCPS"), value: fmt(mockAdminStats.totalCPS), sub: "CPS", icon: DollarSign, color: "text-mint-bright", bg: "bg-mint-dim/40 border border-mint/30" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-foreground font-[family-name:var(--font-fraunces)]">{t("admin.title")}</h1>
        <p className="text-text-mute mt-1">{t("admin.subtitle")}</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {cards.map((c) => (
          <Card key={c.title}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-mute">{c.title}</p>
                  <p className="text-2xl font-medium mt-1 text-foreground font-[family-name:var(--font-fraunces)]">{c.value}</p>
                  <p className="text-xs text-text-mute mt-1">{c.sub}</p>
                </div>
                <div className={`${c.bg} ${c.color} p-3 rounded-lg`}>
                  <c.icon className="w-5 h-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
