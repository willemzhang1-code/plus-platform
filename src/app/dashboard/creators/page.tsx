"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, UserPlus, BarChart3 } from "lucide-react";
import { mockTopCreators } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";

const statusStyles: Record<string, string> = {
  Approved: "bg-mint-dim text-mint border border-mint/30 hover:bg-mint-dim",
  Pending: "bg-[#3a2e10] text-amber-300 border border-amber-500/30 hover:bg-[#3a2e10]",
  Rejected: "bg-destructive/15 text-destructive border border-destructive/30 hover:bg-destructive/15",
};

const creators = mockTopCreators.map((c, i) => ({
  ...c,
  status: i < 7 ? "Approved" : i < 9 ? "Pending" : "Rejected",
}));

function formatCurrency(v: number) {
  return `$${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function CreatorsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { t } = useI18n();

  const filtered = creators.filter((c) => {
    if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (statusFilter !== "all" && c.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-foreground font-[family-name:var(--font-fraunces)]">{t("creators.title")}</h1>
          <p className="text-text-mute text-sm mt-1">{t("creators.subtitle")}</p>
        </div>
        <Button className="bg-mint text-ink hover:bg-mint-bright font-semibold">
          <UserPlus className="w-4 h-4 mr-2" />
          {t("creators.invite")}
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder={t("creators.search")} className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={statusFilter} onValueChange={(v) => v && setStatusFilter(v)}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder={t("common.allStatus")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("common.allStatus")}</SelectItem>
                <SelectItem value="Approved">{t("creators.approved")}</SelectItem>
                <SelectItem value="Pending">{t("creators.pending")}</SelectItem>
                <SelectItem value="Rejected">{t("creators.rejected")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          {filtered.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("creators.table.name")}</TableHead>
                  <TableHead>{t("common.status")}</TableHead>
                  <TableHead>{t("creators.table.platforms")}</TableHead>
                  <TableHead className="text-right">{t("creators.table.followers")}</TableHead>
                  <TableHead>{t("creators.table.region")}</TableHead>
                  <TableHead>{t("creators.table.language")}</TableHead>
                  <TableHead className="text-right">{t("creators.table.earnings")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.name}</TableCell>
                    <TableCell><Badge className={statusStyles[c.status]}>{c.status}</Badge></TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        {c.platforms.twitch && <Badge variant="secondary" className="text-xs">Twitch</Badge>}
                        {c.platforms.youtube && <Badge variant="secondary" className="text-xs">YouTube</Badge>}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">{c.followers.toLocaleString()}</TableCell>
                    <TableCell>{c.region}</TableCell>
                    <TableCell>{c.language}</TableCell>
                    <TableCell className="text-right font-medium">{formatCurrency(c.earnings)}</TableCell>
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
