"use client";

import {
  mockSalesData,
  mockPerformanceMetrics,
  mockRevenueChart,
  mockTopCreators,
  mockSalesHistory,
} from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DollarSign, Users, UserPlus, RotateCcw, BarChart3 } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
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

export default function DashboardPage() {
  const { t } = useI18n();

  const metricCards = [
    {
      title: t("dashboard.metrics.revenue"),
      value: formatCurrency(mockSalesData.lifetime.gross),
      description: t("dashboard.metrics.lifetime"),
      icon: DollarSign,
      color: "text-mint",
      bg: "bg-mint-dim/40 border border-mint/30",
    },
    {
      title: t("dashboard.metrics.creators"),
      value: "0",
      description: t("dashboard.metrics.allPrograms"),
      icon: Users,
      color: "text-mint",
      bg: "bg-mint-dim/40 border border-mint/30",
    },
    {
      title: t("dashboard.metrics.conversion"),
      value: `${mockPerformanceMetrics.freePlayerConversion.rate}%`,
      description: `${mockPerformanceMetrics.freePlayerConversion.total} ${t("dashboard.metrics.conversions")}`,
      icon: UserPlus,
      color: "text-mint",
      bg: "bg-mint-dim/40 border border-mint/30",
    },
    {
      title: t("dashboard.metrics.reactivation"),
      value: `${mockPerformanceMetrics.playerReactivation.rate}%`,
      description: `${mockPerformanceMetrics.playerReactivation.total} ${t("dashboard.metrics.reactivated")}`,
      icon: RotateCcw,
      color: "text-mint-bright",
      bg: "bg-mint-dim/40 border border-mint/30",
    },
  ];

  const hasChartData = mockRevenueChart.length > 0;
  const hasCreators = mockTopCreators.length > 0;
  const hasSales = mockSalesHistory.length > 0;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-foreground font-[family-name:var(--font-fraunces)]">{t("dashboard.title")}</h1>
        <p className="text-text-mute text-sm mt-1">
          {t("dashboard.subtitle")}
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-4 gap-6">
        {metricCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.title}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{card.title}</p>
                    <p className="text-2xl font-medium mt-1 text-foreground font-[family-name:var(--font-fraunces)]">{card.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {card.description}
                    </p>
                  </div>
                  <div className={`${card.bg} ${card.color} p-3 rounded-lg`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            {t("dashboard.chart.revenue30d")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {hasChartData ? (
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockRevenueChart}>
                  <defs>
                    <linearGradient id="grossGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#34D399" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#34D399" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="netGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6EE7B7" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#6EE7B7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                  <XAxis dataKey="date" tick={{ fill: "#5C5C5C", fontSize: 12 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fill: "#5C5C5C", fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                  <Tooltip formatter={(value) => [formatCurrency(Number(value))]} contentStyle={{ borderRadius: "8px", border: "1px solid #262626", background: "#151515", color: "#F5F5F5", boxShadow: "0 4px 12px rgba(0,0,0,0.4)" }} />
                  <Area type="monotone" dataKey="grossRevenue" stroke="#34D399" strokeWidth={2} fill="url(#grossGrad)" name={t("dashboard.chart.grossRevenue")} />
                  <Area type="monotone" dataKey="netRevenue" stroke="#6EE7B7" strokeWidth={2} fill="url(#netGrad)" name={t("dashboard.chart.netRevenue")} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <EmptyState title={t("dashboard.noData")} description={t("dashboard.noDataDesc")} />
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-6">
        {/* Top Creators */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              {t("dashboard.topCreators")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {hasCreators ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-10">#</TableHead>
                    <TableHead>{t("dashboard.table.creator")}</TableHead>
                    <TableHead className="text-right">{t("dashboard.table.sales")}</TableHead>
                    <TableHead className="text-right">{t("dashboard.table.earnings")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockTopCreators.slice(0, 5).map((creator, i) => (
                    <TableRow key={creator.id}>
                      <TableCell className="font-medium text-muted-foreground">{i + 1}</TableCell>
                      <TableCell className="font-medium">{creator.name}</TableCell>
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

        {/* Recent Sales */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              {t("dashboard.recentSales")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {hasSales ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("dashboard.table.sku")}</TableHead>
                    <TableHead className="text-right">{t("dashboard.table.units")}</TableHead>
                    <TableHead className="text-right">{t("dashboard.table.gross")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockSalesHistory.map((sale) => (
                    <TableRow key={sale.sku}>
                      <TableCell className="font-medium text-sm">{sale.sku}</TableCell>
                      <TableCell className="text-right">{sale.unitsSold}</TableCell>
                      <TableCell className="text-right font-medium">{formatCurrency(sale.gross)}</TableCell>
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
    </div>
  );
}
