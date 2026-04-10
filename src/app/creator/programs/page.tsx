"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Percent, Check, BarChart3 } from "lucide-react";
import { useState } from "react";
import { mockAvailablePrograms } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";

export default function ProgramsPage() {
  const [applied, setApplied] = useState<Set<string>>(new Set());
  const { t } = useI18n();

  const handleApply = (id: string) => {
    setApplied((prev) => new Set(prev).add(id));
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-foreground font-[family-name:var(--font-fraunces)]">{t("creator.browsePrograms")}</h1>
        <p className="text-text-mute mt-1">{t("creator.browseProgramsDesc")}</p>
      </div>

      {mockAvailablePrograms.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {mockAvailablePrograms.map((p) => {
            const isApplied = applied.has(p.id);
            return (
              <Card key={p.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{p.gameName}</CardTitle>
                      <p className="text-sm text-text-mute mt-0.5">{p.publisher}</p>
                    </div>
                    <Badge className="bg-mint-dim text-mint border border-mint/30 hover:bg-mint-dim">{p.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-text-mid">{p.description}</p>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-1.5 text-sm text-text-mute">
                      <Percent className="h-4 w-4 text-mint" />
                      <span className="font-semibold text-foreground">{(p.commissionRate * 100).toFixed(0)}%</span> commission
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-text-mute">
                      <Users className="h-4 w-4 text-mint" />
                      <span className="font-semibold text-foreground">{p.creatorsCount}</span> creators
                    </div>
                  </div>
                  <Button
                    className={isApplied ? "w-full bg-mint-deep text-ink hover:bg-mint-deep cursor-default font-semibold" : "w-full bg-mint text-ink hover:bg-mint-bright font-semibold"}
                    onClick={() => !isApplied && handleApply(p.id)}
                  >
                    {isApplied ? (<><Check className="h-4 w-4 mr-2" />Applied</>) : "Apply Now"}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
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
