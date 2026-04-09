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
  YouTube: "bg-red-100 text-red-700 hover:bg-red-100",
  TikTok: "bg-gray-900 text-white hover:bg-gray-900",
  Twitch: "bg-purple-100 text-purple-700 hover:bg-purple-100",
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
        <h1 className="text-2xl font-bold tracking-tight">{t("content.title")}</h1>
        <p className="text-muted-foreground text-sm mt-1">{t("content.subtitle")}</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 text-blue-600 p-2 rounded-lg"><Video className="w-4 h-4" /></div>
              <div>
                <p className="text-xs text-muted-foreground">{t("content.totalVideos")}</p>
                <p className="text-xl font-bold">{mockContentInsights.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="bg-cyan-50 text-cyan-600 p-2 rounded-lg"><Eye className="w-4 h-4" /></div>
              <div>
                <p className="text-xs text-muted-foreground">{t("content.totalViews")}</p>
                <p className="text-xl font-bold">{totalViews.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="bg-pink-50 text-pink-600 p-2 rounded-lg"><ThumbsUp className="w-4 h-4" /></div>
              <div>
                <p className="text-xs text-muted-foreground">{t("content.totalLikes")}</p>
                <p className="text-xl font-bold">{totalLikes.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="bg-green-50 text-green-600 p-2 rounded-lg"><MessageSquare className="w-4 h-4" /></div>
              <div>
                <p className="text-xs text-muted-foreground">{t("content.linkedRevenue")}</p>
                <p className="text-xl font-bold">{fmt(totalRevenue)}</p>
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
                    <TableCell className="text-muted-foreground text-sm">{c.publishedAt}</TableCell>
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
