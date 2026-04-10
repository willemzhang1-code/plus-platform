"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp, Clock, Ticket, ArrowRight, BarChart3 } from "lucide-react";
import Link from "next/link";
import { mockCreatorDashboard, mockCreatorEarnings } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";

export default function CreatorDashboard() {
  const { t } = useI18n();
  const recentEarnings = mockCreatorEarnings.slice(0, 5);

  const metricCards = [
    {
      title: t("creator.totalEarnings"),
      value: `$${mockCreatorDashboard.totalEarnings.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: "text-mint",
      bg: "bg-mint-dim/40 border border-mint/30",
    },
    {
      title: t("creator.thisMonth"),
      value: `$${mockCreatorDashboard.thisMonthEarnings.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
      icon: TrendingUp,
      color: "text-mint",
      bg: "bg-mint-dim/40 border border-mint/30",
    },
    {
      title: t("creator.pendingEarnings"),
      value: `$${mockCreatorDashboard.pendingEarnings.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
      icon: Clock,
      color: "text-mint-bright",
      bg: "bg-mint-dim/40 border border-mint/30",
    },
    {
      title: t("creator.activeCodes"),
      value: String(mockCreatorDashboard.activeCodes),
      icon: Ticket,
      color: "text-mint",
      bg: "bg-mint-dim/40 border border-mint/30",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-foreground font-[family-name:var(--font-fraunces)]">{t("creator.welcome")}</h1>
        <p className="text-text-mute mt-1">{t("creator.welcomeDesc")}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metricCards.map((m) => (
          <Card key={m.title} className="border-0 shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-mute">{m.title}</p>
                  <p className="text-2xl font-medium mt-1 text-foreground font-[family-name:var(--font-fraunces)]">{m.value}</p>
                </div>
                <div className={`${m.bg} ${m.color} p-3 rounded-xl`}>
                  <m.icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart - empty state */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">{t("creator.earningsTrend")}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="border border-mint/30 bg-mint-dim/40 p-4 rounded-full mb-4">
              <BarChart3 className="w-8 h-8 text-mint" />
            </div>
            <h3 className="text-lg font-medium text-foreground">{t("dashboard.noData")}</h3>
            <p className="text-sm text-text-mute mt-1">{t("dashboard.noDataDesc")}</p>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent earnings */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">{t("creator.recentEarnings")}</CardTitle>
            <Link href="/creator/earnings">
              <Button variant="ghost" size="sm" className="text-mint hover:text-mint-bright">
                {t("creator.viewAll")} <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {recentEarnings.length > 0 ? (
              <div className="space-y-3">
                {recentEarnings.map((e) => (
                  <div key={e.id} className="flex items-center justify-between py-2 border-b last:border-0">
                    <div>
                      <p className="text-sm font-medium">{e.gameName}</p>
                      <p className="text-xs text-text-mute">{e.sku} &middot; {e.date}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">${e.amount.toFixed(2)}</span>
                      <Badge
                        variant={e.status === "PAID" ? "default" : "secondary"}
                        className={e.status === "PAID" ? "bg-mint-dim text-mint border border-mint/30 hover:bg-mint-dim" : "bg-[#3a2e10] text-amber-300 border border-amber-500/30 hover:bg-[#3a2e10]"}
                      >
                        {e.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <p className="text-sm text-text-mute">{t("dashboard.noData")}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick actions */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">{t("creator.quickActions")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link href="/creator/codes" className="block">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-ink-card border border-ink-line hover:border-mint/50 transition-colors cursor-pointer">
                <div className="bg-mint-dim/40 border border-mint/30 text-mint p-3 rounded-lg">
                  <Ticket className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{t("creator.viewCodes")}</p>
                  <p className="text-sm text-text-mute">{t("creator.viewCodesDesc")}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-text-dim ml-auto" />
              </div>
            </Link>
            <Link href="/creator/programs" className="block">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-ink-card border border-ink-line hover:border-mint/50 transition-colors cursor-pointer">
                <div className="bg-mint-dim/40 border border-mint/30 text-mint p-3 rounded-lg">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{t("creator.browsePrograms")}</p>
                  <p className="text-sm text-text-mute">{t("creator.browseProgramsDesc")}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-text-dim ml-auto" />
              </div>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
