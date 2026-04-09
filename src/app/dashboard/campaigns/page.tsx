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
  ACTIVE: "bg-green-100 text-green-700 hover:bg-green-100",
  DRAFT: "bg-gray-100 text-gray-600 hover:bg-gray-100",
  PAUSED: "bg-amber-100 text-amber-700 hover:bg-amber-100",
  ENDED: "bg-red-100 text-red-600 hover:bg-red-100",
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
          <h1 className="text-2xl font-bold tracking-tight">{t("campaigns.title")}</h1>
          <p className="text-muted-foreground text-sm mt-1">{t("campaigns.subtitle")}</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700">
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
                        <p className="text-xs text-muted-foreground">{c.description}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{c.programName}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{c.startDate} — {c.endDate}</TableCell>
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
              <div className="bg-gray-100 p-4 rounded-full mb-4"><BarChart3 className="w-8 h-8 text-gray-400" /></div>
              <h3 className="text-lg font-medium text-gray-900">{t("dashboard.noData")}</h3>
              <p className="text-sm text-muted-foreground mt-1">{t("dashboard.noDataDesc")}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
