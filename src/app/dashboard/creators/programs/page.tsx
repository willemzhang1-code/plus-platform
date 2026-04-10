"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, BarChart3 } from "lucide-react";
import { mockPrograms } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";

const statusStyles: Record<string, string> = {
  ACTIVE: "bg-mint-dim text-mint border border-mint/30 hover:bg-mint-dim",
  PAUSED: "bg-[#3a2e10] text-amber-300 border border-amber-500/30 hover:bg-[#3a2e10]",
  ARCHIVED: "bg-ink-card text-text-mute border border-ink-line hover:bg-ink-card",
};

function formatCurrency(v: number) {
  return `$${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function ProgramsPage() {
  const { t } = useI18n();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-foreground font-[family-name:var(--font-fraunces)]">{t("programs.title")}</h1>
          <p className="text-text-mute text-sm mt-1">{t("programs.subtitle")}</p>
        </div>
        <Button className="bg-mint text-ink hover:bg-mint-bright font-semibold">
          <Plus className="w-4 h-4 mr-2" />
          {t("programs.add")}
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          {mockPrograms.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("programs.table.game")}</TableHead>
                  <TableHead>{t("programs.table.commission")}</TableHead>
                  <TableHead className="text-right">{t("programs.table.creators")}</TableHead>
                  <TableHead className="text-right">{t("programs.table.totalSales")}</TableHead>
                  <TableHead>{t("common.status")}</TableHead>
                  <TableHead>{t("programs.table.created")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPrograms.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.gameName}</TableCell>
                    <TableCell>{(p.commissionRate * 100).toFixed(0)}%</TableCell>
                    <TableCell className="text-right">{p.creatorsCount}</TableCell>
                    <TableCell className="text-right font-medium">{formatCurrency(p.totalSales)}</TableCell>
                    <TableCell><Badge className={statusStyles[p.status]}>{p.status}</Badge></TableCell>
                    <TableCell className="text-text-mute">{p.createdAt}</TableCell>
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
