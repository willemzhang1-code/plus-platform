"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, BarChart3 } from "lucide-react";
import { mockCampaigns } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";

const statusStyles: Record<string, string> = {
  ACTIVE: "bg-mint-dim text-mint border border-mint/30 hover:bg-mint-dim",
  DRAFT: "bg-ink-card text-text-mute border border-ink-line hover:bg-ink-card",
  PAUSED: "bg-[#3a2e10] text-amber-300 border border-amber-500/30 hover:bg-[#3a2e10]",
  ENDED: "bg-destructive/15 text-destructive border border-destructive/30 hover:bg-destructive/15",
};

function formatCurrency(v: number) {
  return `$${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function CampaignsPage() {
  const [statusFilter, setStatusFilter] = useState("all");
  const { t } = useI18n();

  const filtered = mockCampaigns.filter((c) => statusFilter === "all" || c.status === statusFilter);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-foreground font-[family-name:var(--font-fraunces)]">{t("campaigns.title")}</h1>
          <p className="text-text-mute text-sm mt-1">{t("campaigns.subtitle")}</p>
        </div>
        <Button className="bg-mint text-ink hover:bg-mint-bright font-semibold">
          <Plus className="w-4 h-4 mr-2" />
          {t("campaigns.new")}
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold">{t("campaigns.all")}</CardTitle>
            <Select value={statusFilter} onValueChange={(v) => v && setStatusFilter(v)}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder={t("common.allStatus")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("common.allStatus")}</SelectItem>
                <SelectItem value="ACTIVE">{t("campaigns.active")}</SelectItem>
                <SelectItem value="DRAFT">{t("campaigns.draft")}</SelectItem>
                <SelectItem value="ENDED">{t("campaigns.ended")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          {filtered.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("campaigns.table.campaign")}</TableHead>
                  <TableHead>{t("campaigns.table.game")}</TableHead>
                  <TableHead>{t("campaigns.table.period")}</TableHead>
                  <TableHead>{t("campaigns.table.bonus")}</TableHead>
                  <TableHead>{t("campaigns.table.creators")}</TableHead>
                  <TableHead className="text-right">{t("campaigns.table.sales")}</TableHead>
                  <TableHead>{t("common.status")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{c.name}</p>
                        <p className="text-xs text-text-mute">{c.description}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{c.programName}</TableCell>
                    <TableCell className="text-sm text-text-mute">{c.startDate} — {c.endDate}</TableCell>
                    <TableCell>+{(c.bonusRate * 100).toFixed(0)}%</TableCell>
                    <TableCell>{c.creatorsJoined}/{c.creatorsInvited}</TableCell>
                    <TableCell className="text-right font-medium">{formatCurrency(c.totalSales)}</TableCell>
                    <TableCell><Badge className={statusStyles[c.status]}>{c.status}</Badge></TableCell>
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
