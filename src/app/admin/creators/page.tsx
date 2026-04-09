"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, X, BarChart3 } from "lucide-react";
import { mockTopCreators } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";

const creators = mockTopCreators.map((c, i) => ({
  ...c,
  status: i < 7 ? "Approved" : i < 9 ? "Pending" : "Rejected",
}));

const statusStyles: Record<string, string> = {
  Approved: "bg-green-100 text-green-700 hover:bg-green-100",
  Pending: "bg-amber-100 text-amber-700 hover:bg-amber-100",
  Rejected: "bg-red-100 text-red-700 hover:bg-red-100",
};

export default function AdminCreatorsPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{t("admin.creators.title")}</h1>
        <p className="text-gray-500 mt-1">{t("admin.creators.subtitle")}</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          {creators.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("dashboard.table.creator")}</TableHead>
                  <TableHead>{t("common.status")}</TableHead>
                  <TableHead>{t("creators.table.platforms")}</TableHead>
                  <TableHead>{t("creators.table.region")}</TableHead>
                  <TableHead className="text-right">{t("dashboard.table.earnings")}</TableHead>
                  <TableHead>{t("common.actions")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {creators.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.name}</TableCell>
                    <TableCell><Badge className={statusStyles[c.status]}>{c.status}</Badge></TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        {c.platforms.twitch && <Badge variant="secondary" className="text-xs">Twitch</Badge>}
                        {c.platforms.youtube && <Badge variant="secondary" className="text-xs">YouTube</Badge>}
                      </div>
                    </TableCell>
                    <TableCell>{c.region}</TableCell>
                    <TableCell className="text-right font-medium">${c.earnings.toFixed(2)}</TableCell>
                    <TableCell>
                      {c.status === "Pending" && (
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="h-7 text-green-600 border-green-200 hover:bg-green-50">
                            <Check className="w-3 h-3 mr-1" />{t("admin.approve")}
                          </Button>
                          <Button size="sm" variant="outline" className="h-7 text-red-600 border-red-200 hover:bg-red-50">
                            <X className="w-3 h-3 mr-1" />{t("admin.reject")}
                          </Button>
                        </div>
                      )}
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
