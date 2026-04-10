"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Video, Eye, ThumbsUp, MessageSquare, BarChart3 } from "lucide-react";
import { mockContentInsights } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";

const platformColors: Record<string, string> = {
  YouTube: "bg-destructive/15 text-destructive border border-destructive/30 hover:bg-destructive/15",
  TikTok: "bg-ink-card text-foreground border border-ink-line hover:bg-ink-card",
  Twitch: "bg-mint-dim text-mint border border-mint/30 hover:bg-mint-dim",
};

function fmt(v: number) {
  return `$${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function ContentInsightsPage() {
  const [platform, setPlatform] = useState("all");
  const [search, setSearch] = useState("");
  const { t } = useI18n();

  const filtered = mockContentInsights.filter((c) => {
    if (platform !== "all" && c.platform !== platform) return false;
    if (search && !c.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const totalViews = mockContentInsights.reduce((s, c) => s + c.views, 0);
  const totalLikes = mockContentInsights.reduce((s, c) => s + c.likes, 0);
  const totalRevenue = mockContentInsights.reduce((s, c) => s + c.revenue, 0);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-foreground font-[family-name:var(--font-fraunces)]">{t("content.title")}</h1>
        <p className="text-text-mute text-sm mt-1">{t("content.subtitle")}</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="bg-mint-dim/40 border border-mint/30 text-mint p-2 rounded-lg"><Video className="w-4 h-4" /></div>
              <div>
                <p className="text-xs text-text-mute">{t("content.totalVideos")}</p>
                <p className="text-xl font-medium text-foreground font-[family-name:var(--font-fraunces)]">{mockContentInsights.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="bg-mint-dim/40 border border-mint/30 text-mint p-2 rounded-lg"><Eye className="w-4 h-4" /></div>
              <div>
                <p className="text-xs text-text-mute">{t("content.totalViews")}</p>
                <p className="text-xl font-medium text-foreground font-[family-name:var(--font-fraunces)]">{totalViews.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="bg-mint-dim/40 border border-mint/30 text-mint p-2 rounded-lg"><ThumbsUp className="w-4 h-4" /></div>
              <div>
                <p className="text-xs text-text-mute">{t("content.totalLikes")}</p>
                <p className="text-xl font-medium text-foreground font-[family-name:var(--font-fraunces)]">{totalLikes.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="bg-mint-dim/40 border border-mint/30 text-mint p-2 rounded-lg"><MessageSquare className="w-4 h-4" /></div>
              <div>
                <p className="text-xs text-text-mute">{t("content.linkedRevenue")}</p>
                <p className="text-xl font-medium text-mint font-[family-name:var(--font-fraunces)]">{fmt(totalRevenue)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder={t("content.searchContent")} className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={platform} onValueChange={(v) => v && setPlatform(v)}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder={t("content.allPlatforms")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("content.allPlatforms")}</SelectItem>
                <SelectItem value="YouTube">YouTube</SelectItem>
                <SelectItem value="TikTok">TikTok</SelectItem>
                <SelectItem value="Twitch">Twitch</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          {filtered.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("content.table.creator")}</TableHead>
                  <TableHead>{t("content.table.platform")}</TableHead>
                  <TableHead>{t("content.table.title")}</TableHead>
                  <TableHead className="text-right">{t("content.table.views")}</TableHead>
                  <TableHead className="text-right">{t("content.table.likes")}</TableHead>
                  <TableHead className="text-right">{t("content.table.comments")}</TableHead>
                  <TableHead className="text-right">{t("content.table.revenue")}</TableHead>
                  <TableHead>{t("content.table.published")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.creator}</TableCell>
                    <TableCell><Badge className={platformColors[c.platform]}>{c.platform}</Badge></TableCell>
                    <TableCell className="max-w-[200px] truncate text-sm">{c.title}</TableCell>
                    <TableCell className="text-right">{c.views.toLocaleString()}</TableCell>
                    <TableCell className="text-right">{c.likes.toLocaleString()}</TableCell>
                    <TableCell className="text-right">{c.comments.toLocaleString()}</TableCell>
                    <TableCell className="text-right font-medium">{fmt(c.revenue)}</TableCell>
                    <TableCell className="text-text-mute text-sm">{c.publishedAt}</TableCell>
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
