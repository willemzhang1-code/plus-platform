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
      <div className="bg-gray-100 p-4 rounded-full mb-4">
        <BarChart3 className="w-8 h-8 text-gray-400" />
      </div>
      <h3 className="text-lg font-medium text-gray-900">{title}</h3>
      <p className="text-sm text-muted-foreground mt-1 max-w-sm">{description}</p>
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
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      title: t("dashboard.metrics.creators"),
      value: "0",
      description: t("dashboard.metrics.allPrograms"),
      icon: Users,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      title: t("dashboard.metrics.conversion"),
      value: `${mockPerformanceMetrics.freePlayerConversion.rate}%`,
      description: `${mockPerformanceMetrics.freePlayerConversion.total} ${t("dashboard.metrics.conversions")}`,
      icon: UserPlus,
      color: "text-cyan-600",
      bg: "bg-cyan-50",
    },
    {
      title: t("dashboard.metrics.reactivation"),
      value: `${mockPerformanceMetrics.playerReactivation.rate}%`,
      description: `${mockPerformanceMetrics.playerReactivation.total} ${t("dashboard.metrics.reactivated")}`,
      icon: RotateCcw,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
  ];

  const hasChartData = mockRevenueChart.length > 0;
  const hasCreators = mockTopCreators.length > 0;
  const hasSales = mockSalesHistory.length > 0;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t("dashboard.title")}</h1>
        <p className="text-muted-foreground text-sm mt-1">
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
                    <p className="text-2xl font-bold mt-1">{card.value}</p>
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
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="netGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="date" tick={{ fill: "#888", fontSize: 12 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fill: "#888", fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                  <Tooltip formatter={(value) => [formatCurrency(Number(value))]} contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)" }} />
                  <Area type="monotone" dataKey="grossRevenue" stroke="#6366f1" strokeWidth={2} fill="url(#grossGrad)" name={t("dashboard.chart.grossRevenue")} />
                  <Area type="monotone" dataKey="netRevenue" stroke="#06b6d4" strokeWidth={2} fill="url(#netGrad)" name={t("dashboard.chart.netRevenue")} />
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
