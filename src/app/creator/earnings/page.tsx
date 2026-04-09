"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, DollarSign, TrendingUp, TrendingDown, Clock, BarChart3 } from "lucide-react";
import { useState } from "react";
import { mockCreatorDashboard, mockCreatorEarnings } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";

export default function EarningsPage() {
  const [gameFilter, setGameFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const { t } = useI18n();

  const filtered = mockCreatorEarnings.filter((e) => {
    if (gameFilter !== "all" && e.gameName !== gameFilter) return false;
    if (statusFilter !== "all" && e.status !== statusFilter) return false;
    return true;
  });

  const summaryCards = [
    { title: t("creator.totalEarnings"), value: `$${mockCreatorDashboard.totalEarnings.toLocaleString("en-US", { minimumFractionDigits: 2 })}`, icon: DollarSign, color: "text-green-600", bg: "bg-green-50" },
    { title: t("creator.thisMonth"), value: `$${mockCreatorDashboard.thisMonthEarnings.toLocaleString("en-US", { minimumFractionDigits: 2 })}`, icon: TrendingUp, color: "text-indigo-600", bg: "bg-indigo-50" },
    { title: "Last Month", value: `$${mockCreatorDashboard.lastMonthEarnings.toLocaleString("en-US", { minimumFractionDigits: 2 })}`, icon: TrendingDown, color: "text-blue-600", bg: "bg-blue-50" },
    { title: t("creator.pendingEarnings"), value: `$${mockCreatorDashboard.pendingEarnings.toLocaleString("en-US", { minimumFractionDigits: 2 })}`, icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t("creator.nav.earnings")}</h1>
          <p className="text-gray-500 mt-1">{t("creator.welcomeDesc")}</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          {t("common.export")}
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((c) => (
          <Card key={c.title} className="border-0 shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{c.title}</p>
                  <p className="text-2xl font-bold mt-1">{c.value}</p>
                </div>
                <div className={`${c.bg} ${c.color} p-3 rounded-xl`}>
                  <c.icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex flex-wrap items-center gap-4">
            <CardTitle className="text-lg">{t("creator.recentEarnings")}</CardTitle>
            <div className="flex items-center gap-3 ml-auto">
              <Select value={statusFilter} onValueChange={(v) => v && setStatusFilter(v)}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder={t("common.allStatus")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("common.allStatus")}</SelectItem>
                  <SelectItem value="PAID">Paid</SelectItem>
                  <SelectItem value="PENDING">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {filtered.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("common.date")}</TableHead>
                  <TableHead>Game</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>{t("common.status")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell className="text-gray-500">{e.date}</TableCell>
                    <TableCell className="font-medium">{e.gameName}</TableCell>
                    <TableCell className="text-gray-500">{e.sku}</TableCell>
                    <TableCell className="text-right font-semibold">${e.amount.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge className={e.status === "PAID" ? "bg-green-100 text-green-700 hover:bg-green-100" : "bg-amber-100 text-amber-700 hover:bg-amber-100"}>
                        {e.status}
                      </Badge>
                    </TableCell>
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
