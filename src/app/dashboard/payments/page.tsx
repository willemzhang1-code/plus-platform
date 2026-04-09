"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Clock, CheckCircle, BarChart3 } from "lucide-react";
import { mockPayments } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";

const statusStyles: Record<string, string> = {
  PAID: "bg-green-100 text-green-700 hover:bg-green-100",
  DRAFT: "bg-gray-100 text-gray-600 hover:bg-gray-100",
  SENT: "bg-blue-100 text-blue-700 hover:bg-blue-100",
  OVERDUE: "bg-red-100 text-red-700 hover:bg-red-100",
};

function fmt(v: number) {
  return `$${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function PaymentsPage() {
  const { t } = useI18n();
  const totalPaid = mockPayments.filter((p) => p.status === "PAID").reduce((s, p) => s + p.totalBilled, 0);
  const outstanding = mockPayments.filter((p) => p.status !== "PAID").reduce((s, p) => s + p.totalBilled, 0);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t("payments.title")}</h1>
        <p className="text-muted-foreground text-sm mt-1">{t("payments.subtitle")}</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{t("payments.totalPaid")}</p>
                <p className="text-2xl font-bold mt-1">{fmt(totalPaid)}</p>
              </div>
              <div className="bg-green-50 text-green-600 p-3 rounded-lg">
                <CheckCircle className="w-5 h-5" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{t("payments.outstanding")}</p>
                <p className="text-2xl font-bold mt-1">{fmt(outstanding)}</p>
              </div>
              <div className="bg-amber-50 text-amber-600 p-3 rounded-lg">
                <Clock className="w-5 h-5" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{t("payments.feeStructure")}</p>
                <p className="text-lg font-bold mt-1">{t("payments.serviceCPS")}</p>
              </div>
              <div className="bg-indigo-50 text-indigo-600 p-3 rounded-lg">
                <DollarSign className="w-5 h-5" />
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
                    <TableCell className="text-right text-muted-foreground">{fmt(p.creatorPayouts)}</TableCell>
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
