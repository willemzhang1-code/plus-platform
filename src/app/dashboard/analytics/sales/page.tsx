"use client";

import { useState } from "react";
import {
  mockSalesData,
  mockPerformanceMetrics,
  mockRevenueChart,
  mockTopCreators,
  mockSalesHistory,
} from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, BarChart3 } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useI18n } from "@/lib/i18n";

function formatCurrency(value: number) {
  return `$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="border border-mint/30 bg-mint-dim/40 p-4 rounded-full mb-4">
        <BarChart3 className="w-8 h-8 text-mint" />
      </div>
      <h3 className="text-lg font-medium text-foreground">{title}</h3>
      <p className="text-sm text-text-mute mt-1 max-w-sm">{description}</p>
    </div>
  );
}

export default function SalesAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30d");
  const { t } = useI18n();

  const earningsSnapshots = [
    { label: t("sales.last24h"), data: mockSalesData.last24h },
    { label: t("sales.last7d"), data: mockSalesData.last7d },
    { label: t("sales.last30d"), data: mockSalesData.last30d },
    { label: t("sales.sinceLastPayment"), data: mockSalesData.sinceLastPayment },
    { label: t("sales.lifetime"), data: mockSalesData.lifetime },
  ];

  const performanceCards = [
    { label: t("sales.freeConversion"), value: `${mockPerformanceMetrics.freePlayerConversion.rate}%`, sub: `${mockPerformanceMetrics.freePlayerConversion.total} conversions` },
    { label: t("sales.playerReactivation"), value: `${mockPerformanceMetrics.playerReactivation.rate}%`, sub: `${mockPerformanceMetrics.playerReactivation.total} players` },
    { label: t("sales.roas"), value: `${mockPerformanceMetrics.roas}x`, sub: "Return on ad spend" },
    { label: t("sales.avgLTV"), value: formatCurrency(mockPerformanceMetrics.avgLTV), sub: "Per acquired player" },
    { label: t("sales.payingRate"), value: `${mockPerformanceMetrics.payingRate}%`, sub: "Of total players" },
  ];

  const hasChartData = mockRevenueChart.length > 0;
  const hasCreators = mockTopCreators.length > 0;
  const hasSales = mockSalesHistory.length > 0;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-foreground font-[family-name:var(--font-fraunces)]">{t("sales.title")}</h1>
          <p className="text-text-mute text-sm mt-1">{t("sales.subtitle")}</p>
        </div>
        <Select value={timeRange} onValueChange={(v) => v && setTimeRange(v)}>
          <SelectTrigger className="w-[160px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">{t("sales.last7d")}</SelectItem>
            <SelectItem value="30d">{t("sales.last30d")}</SelectItem>
            <SelectItem value="90d">{t("sales.last90d")}</SelectItem>
            <SelectItem value="all">{t("sales.allTime")}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">{t("sales.grossRevenue")}</CardTitle>
        </CardHeader>
        <CardContent>
          {hasChartData ? (
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockRevenueChart}>
                  <defs>
                    <linearGradient id="salesGrossGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#34D399" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#34D399" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="salesNetGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6EE7B7" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#6EE7B7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                  <XAxis dataKey="date" tick={{ fill: "#5C5C5C", fontSize: 12 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fill: "#5C5C5C", fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                  <Tooltip formatter={(value) => [formatCurrency(Number(value))]} contentStyle={{ borderRadius: "8px", border: "1px solid #262626", background: "#151515", color: "#F5F5F5", boxShadow: "0 4px 12px rgba(0,0,0,0.4)" }} />
                  <Area type="monotone" dataKey="grossRevenue" stroke="#34D399" strokeWidth={2} fill="url(#salesGrossGrad)" name={t("sales.grossRevenue")} />
                  <Area type="monotone" dataKey="netRevenue" stroke="#6EE7B7" strokeWidth={2} fill="url(#salesNetGrad)" name={t("sales.netRevenue")} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <EmptyState title={t("dashboard.noData")} description={t("dashboard.noDataDesc")} />
          )}
        </CardContent>
      </Card>

      {/* Earnings Snapshot */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">{t("sales.snapshot")}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 divide-x divide-ink-line">
            {earningsSnapshots.map((snap) => (
              <div key={snap.label} className="px-4 first:pl-0 last:pr-0">
                <p className="text-xs text-text-mute font-medium">{snap.label}</p>
                <p className="text-lg font-medium mt-1 text-foreground font-[family-name:var(--font-fraunces)]">{formatCurrency(snap.data.gross)}</p>
                <p className="text-xs text-text-mute">{t("sales.net")}: {formatCurrency(snap.data.net)}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid grid-cols-5 gap-4">
        {performanceCards.map((card) => (
          <Card key={card.label}>
            <CardContent className="pt-6">
              <p className="text-xs text-text-mute font-medium">{card.label}</p>
              <p className="text-2xl font-medium mt-1 text-foreground font-[family-name:var(--font-fraunces)]">{card.value}</p>
              <p className="text-xs text-text-mute mt-1">{card.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Top Creators */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">{t("sales.topCreators")}</CardTitle>
        </CardHeader>
        <CardContent>
          {hasCreators ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">{t("dashboard.table.rank")}</TableHead>
                  <TableHead>{t("dashboard.table.creator")}</TableHead>
                  <TableHead>{t("sales.platforms")}</TableHead>
                  <TableHead className="text-right">{t("dashboard.table.sales")}</TableHead>
                  <TableHead className="text-right">{t("dashboard.table.earnings")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockTopCreators.map((creator, i) => (
                  <TableRow key={creator.id}>
                    <TableCell className="font-medium text-muted-foreground">{i + 1}</TableCell>
                    <TableCell className="font-medium">{creator.name}</TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        {creator.platforms.twitch && <Badge variant="secondary" className="text-xs">Twitch</Badge>}
                        {creator.platforms.youtube && <Badge variant="secondary" className="text-xs">YouTube</Badge>}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">{creator.sales}</TableCell>
                    <TableCell className="text-right font-medium">{formatCurrency(creator.earnings)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <EmptyState title={t("dashboard.noData")} description={t("dashboard.noDataDesc")} />
          )}
        </CardContent>
      </Card>

      {/* Sales History */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base font-semibold">{t("sales.history")}</CardTitle>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            {t("common.export")}
          </Button>
        </CardHeader>
        <CardContent>
          {hasSales ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("dashboard.table.sku")}</TableHead>
                  <TableHead className="text-right">{t("sales.unitsSold")}</TableHead>
                  <TableHead className="text-right">{t("sales.grossRevenue")}</TableHead>
                  <TableHead className="text-right">{t("sales.netRevenue")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockSalesHistory.map((sale) => (
                  <TableRow key={sale.sku}>
                    <TableCell className="font-medium">{sale.sku}</TableCell>
                    <TableCell className="text-right">{sale.unitsSold}</TableCell>
                    <TableCell className="text-right">{formatCurrency(sale.gross)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(sale.net)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <EmptyState title={t("dashboard.noData")} description={t("dashboard.noDataDesc")} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
