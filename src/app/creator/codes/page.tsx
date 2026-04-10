"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Copy, Check, Ticket, BarChart3 } from "lucide-react";
import { useState } from "react";
import { mockCreatorCodes } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";

const statusStyles: Record<string, string> = {
  ACTIVE: "bg-mint-dim text-mint border border-mint/30 hover:bg-mint-dim",
  PAUSED: "bg-[#3a2e10] text-amber-300 border border-amber-500/30 hover:bg-[#3a2e10]",
  EXPIRED: "bg-ink-card text-text-mute border border-ink-line hover:bg-ink-card",
};

export default function CodesPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { t } = useI18n();

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-foreground font-[family-name:var(--font-fraunces)]">{t("creator.nav.codes")}</h1>
        <p className="text-text-mute mt-1">{t("creator.viewCodesDesc")}</p>
      </div>

      {mockCreatorCodes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {mockCreatorCodes.map((c) => (
            <Card key={c.id} className="border-0 shadow-sm overflow-hidden">
              <div className={`h-1.5 ${c.status === "ACTIVE" ? "bg-mint" : c.status === "PAUSED" ? "bg-amber-400" : "bg-ink-line"}`} />
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{c.gameName}</CardTitle>
                  <Badge className={statusStyles[c.status]}>{c.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-ink border border-dashed border-ink-line rounded-lg px-4 py-3 text-center">
                    <code className="text-lg font-bold tracking-wider text-mint">{c.code}</code>
                  </div>
                  <Button variant="outline" size="icon" className="shrink-0" onClick={() => handleCopy(c.code, c.id)}>
                    {copiedId === c.id ? <Check className="h-4 w-4 text-mint" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 rounded-lg bg-ink border border-ink-line">
                    <p className="text-xs text-text-mute">{t("dashboard.table.sales")}</p>
                    <p className="text-lg font-medium text-foreground font-[family-name:var(--font-fraunces)]">{c.totalSales}</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-ink border border-ink-line">
                    <p className="text-xs text-text-mute">{t("dashboard.table.earnings")}</p>
                    <p className="text-lg font-medium text-mint font-[family-name:var(--font-fraunces)]">${c.totalEarnings.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="border border-mint/30 bg-mint-dim/40 p-4 rounded-full mb-4"><BarChart3 className="w-8 h-8 text-mint" /></div>
          <h3 className="text-lg font-medium text-foreground">{t("dashboard.noData")}</h3>
          <p className="text-sm text-text-mute mt-1">{t("dashboard.noDataDesc")}</p>
        </div>
      )}
    </div>
  );
}
