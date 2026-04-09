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
          <h1 className="text-2xl font-bold text-gray-900">{t("creator.nav.content")}</h1>
          <p className="text-gray-500 mt-1">{t("content.subtitle")}</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Content
        </Button>
      </div>

      <Card className="border-0 shadow-sm">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="bg-gray-100 p-4 rounded-full mb-4">
              <BarChart3 className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">{t("dashboard.noData")}</h3>
            <p className="text-sm text-muted-foreground mt-1">{t("dashboard.noDataDesc")}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
