"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wallet, DollarSign, ArrowUpRight, BarChart3 } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function PayoutsPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-foreground font-[family-name:var(--font-fraunces)]">{t("creator.nav.payouts")}</h1>
          <p className="text-text-mute mt-1">{t("creator.welcomeDesc")}</p>
        </div>
        <Button className="bg-mint text-ink hover:bg-mint-bright font-semibold">
          <ArrowUpRight className="w-4 h-4 mr-2" />
          Request Payout
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-mute">{t("creator.pendingEarnings")}</p>
                <p className="text-2xl font-medium mt-1 text-foreground font-[family-name:var(--font-fraunces)]">$0.00</p>
              </div>
              <div className="bg-mint-dim/40 border border-mint/30 text-mint p-3 rounded-xl">
                <Wallet className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-mute">{t("creator.totalEarnings")}</p>
                <p className="text-2xl font-medium mt-1 text-mint font-[family-name:var(--font-fraunces)]">$0.00</p>
              </div>
              <div className="bg-mint-dim/40 border border-mint/30 text-mint p-3 rounded-xl">
                <DollarSign className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">{t("payments.history")}</CardTitle>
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
    </div>
  );
}
