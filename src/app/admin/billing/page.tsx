"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Clock, Receipt, BarChart3 } from "lucide-react";
import { mockAdminStats, mockPayments } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";

function fmt(v: number) {
  return `$${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

const statusStyles: Record<string, string> = {
  PAID: "bg-mint-dim text-mint border border-mint/30 hover:bg-mint-dim",
  DRAFT: "bg-ink-card text-text-mute border border-ink-line hover:bg-ink-card",
  SENT: "bg-mint-dim text-mint border border-mint/30 hover:bg-mint-dim",
};

export default function BillingPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-foreground font-[family-name:var(--font-fraunces)]">{t("admin.billing.title")}</h1>
        <p className="text-text-mute mt-1">{t("admin.billing.subtitle")}</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-mute">{t("admin.totalServiceFees")}</p>
                <p className="text-2xl font-medium mt-1 text-foreground font-[family-name:var(--font-fraunces)]">{fmt(mockAdminStats.totalServiceFees)}</p>
              </div>
              <div className="bg-mint-dim/40 border border-mint/30 text-mint p-3 rounded-lg">
                <Clock className="w-5 h-5" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-mute">{t("admin.totalCPS")}</p>
                <p className="text-2xl font-medium mt-1 text-foreground font-[family-name:var(--font-fraunces)]">{fmt(mockAdminStats.totalCPS)}</p>
              </div>
              <div className="bg-mint-dim/40 border border-mint/30 text-mint p-3 rounded-lg">
                <DollarSign className="w-5 h-5" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-mute">{t("admin.monthlyRevenue")}</p>
                <p className="text-2xl font-medium mt-1 text-mint font-[family-name:var(--font-fraunces)]">{fmt(mockAdminStats.totalServiceFees + mockAdminStats.totalCPS)}</p>
                <p className="text-xs text-text-mute mt-1">{t("payments.serviceCPS")}</p>
              </div>
              <div className="bg-mint-dim/40 border border-mint/30 text-mint p-3 rounded-lg">
                <Receipt className="w-5 h-5" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">{t("payments.history")}</CardTitle>
        </CardHeader>
        <CardContent>
          {mockPayments.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("common.period")}</TableHead>
                  <TableHead className="text-right">{t("payments.table.creatorPayouts")}</TableHead>
                  <TableHead className="text-right">{t("payments.table.serviceFee")}</TableHead>
                  <TableHead className="text-right">{t("payments.table.cps")}</TableHead>
                  <TableHead className="text-right">{t("payments.table.total")}</TableHead>
                  <TableHead>{t("common.status")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPayments.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.period}</TableCell>
                    <TableCell className="text-right text-text-mute">{fmt(p.creatorPayouts)}</TableCell>
                    <TableCell className="text-right">{fmt(p.serviceFee)}</TableCell>
                    <TableCell className="text-right">{fmt(p.cpsAmount)}</TableCell>
                    <TableCell className="text-right font-bold">{fmt(p.totalBilled)}</TableCell>
                    <TableCell><Badge className={statusStyles[p.status]}>{p.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="border border-mint/30 bg-mint-dim/40 p-4 rounded-full mb-4"><BarChart3 className="w-8 h-8 text-mint" /></div>
              <h3 className="text-lg font-medium text-foreground">{t("dashboard.noData")}</h3>
              <p className="text-sm text-text-mute mt-1">{t("dashboard.noDataDesc")}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
