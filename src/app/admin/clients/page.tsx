"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { BarChart3 } from "lucide-react";
import { mockAdminClients } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";

const statusStyles: Record<string, string> = {
  ACTIVE: "bg-mint-dim text-mint border border-mint/30 hover:bg-mint-dim",
  PAUSED: "bg-[#3a2e10] text-amber-300 border border-amber-500/30 hover:bg-[#3a2e10]",
};

function fmt(v: number) {
  return `$${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function ClientsPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-foreground font-[family-name:var(--font-fraunces)]">{t("admin.clients.title")}</h1>
        <p className="text-text-mute mt-1">{t("admin.clients.subtitle")}</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          {mockAdminClients.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company</TableHead>
                  <TableHead>Games</TableHead>
                  <TableHead className="text-right">{t("dashboard.nav.creators")}</TableHead>
                  <TableHead className="text-right">Total Spend</TableHead>
                  <TableHead>{t("common.status")}</TableHead>
                  <TableHead>Joined</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockAdminClients.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.name}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {c.games.map((g) => (<Badge key={g} variant="secondary" className="text-xs">{g}</Badge>))}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">{c.creatorsCount}</TableCell>
                    <TableCell className="text-right font-medium">{fmt(c.totalSpend)}</TableCell>
                    <TableCell><Badge className={statusStyles[c.status]}>{c.status}</Badge></TableCell>
                    <TableCell className="text-text-mute">{c.joinedAt}</TableCell>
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
