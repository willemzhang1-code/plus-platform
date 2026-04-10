"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, BarChart3 } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function ContentPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-foreground font-[family-name:var(--font-fraunces)]">{t("creator.nav.content")}</h1>
          <p className="text-text-mute mt-1">{t("content.subtitle")}</p>
        </div>
        <Button className="bg-mint text-ink hover:bg-mint-bright font-semibold">
          <Plus className="w-4 h-4 mr-2" />
          Add Content
        </Button>
      </div>

      <Card className="border-0 shadow-sm">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="border border-mint/30 bg-mint-dim/40 p-4 rounded-full mb-4">
              <BarChart3 className="w-8 h-8 text-mint" />
            </div>
            <h3 className="text-lg font-medium text-foreground">{t("dashboard.noData")}</h3>
            <p className="text-sm text-text-mute mt-1">{t("dashboard.noDataDesc")}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
