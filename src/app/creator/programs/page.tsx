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
        <h1 className="text-2xl font-bold text-gray-900">{t("creator.browsePrograms")}</h1>
        <p className="text-gray-500 mt-1">{t("creator.browseProgramsDesc")}</p>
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
                      <p className="text-sm text-gray-500 mt-0.5">{p.publisher}</p>
                    </div>
                    <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-100">{p.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600">{p.description}</p>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-1.5 text-sm text-gray-500">
                      <Percent className="h-4 w-4 text-indigo-500" />
                      <span className="font-semibold text-gray-900">{(p.commissionRate * 100).toFixed(0)}%</span> commission
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-gray-500">
                      <Users className="h-4 w-4 text-indigo-500" />
                      <span className="font-semibold text-gray-900">{p.creatorsCount}</span> creators
                    </div>
                  </div>
                  <Button
                    className={isApplied ? "w-full bg-green-600 hover:bg-green-600 cursor-default" : "w-full bg-indigo-600 hover:bg-indigo-700"}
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
          <div className="bg-gray-100 p-4 rounded-full mb-4"><BarChart3 className="w-8 h-8 text-gray-400" /></div>
          <h3 className="text-lg font-medium text-gray-900">{t("dashboard.noData")}</h3>
          <p className="text-sm text-muted-foreground mt-1">{t("dashboard.noDataDesc")}</p>
        </div>
      )}
    </div>
  );
}
