"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Key } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function SettingsPage() {
  const [tab, setTab] = useState("general");
  const { t } = useI18n();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-foreground font-[family-name:var(--font-fraunces)]">{t("settings.title")}</h1>
        <p className="text-text-mute text-sm mt-1">{t("settings.subtitle")}</p>
      </div>

      <Tabs value={tab} onValueChange={(v) => v && setTab(v)}>
        <TabsList>
          <TabsTrigger value="general">{t("settings.general")}</TabsTrigger>
          <TabsTrigger value="api-keys">{t("settings.apiKeys")}</TabsTrigger>
          <TabsTrigger value="team">{t("settings.team")}</TabsTrigger>
          <TabsTrigger value="company">{t("settings.company")}</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">{t("settings.notifications")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {["New creator application", "Sales milestone reached", "Monthly report ready", "Campaign status change"].map((item) => (
                <div key={item} className="flex items-center justify-between py-2 border-b last:border-0">
                  <span className="text-sm">{item}</span>
                  <Badge variant="secondary">Email</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api-keys" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">{t("settings.generateKey")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3">
                <Input placeholder="API Key Label" className="max-w-sm" />
                <Button className="bg-mint text-ink hover:bg-mint-bright font-semibold">
                  <Key className="w-4 h-4 mr-2" />
                  {t("settings.generateKey")}
                </Button>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">{t("settings.existingKeys")}</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Label</TableHead>
                    <TableHead>Key</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>{t("programs.table.created")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Production Key</TableCell>
                    <TableCell><code className="text-xs bg-ink-card border border-ink-line text-text-mid px-2 py-1 rounded">pk_live_••••••••••••abcd</code></TableCell>
                    <TableCell><Badge variant="secondary">Private</Badge></TableCell>
                    <TableCell className="text-text-mute">2025-01-15</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Test Key</TableCell>
                    <TableCell><code className="text-xs bg-ink-card border border-ink-line text-text-mid px-2 py-1 rounded">pk_test_••••••••••••efgh</code></TableCell>
                    <TableCell><Badge variant="secondary">Public</Badge></TableCell>
                    <TableCell className="text-text-mute">2025-02-20</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">{t("settings.teamMembers")}</CardTitle>
              <Button size="sm" className="bg-mint text-ink hover:bg-mint-bright font-semibold">
                <Plus className="w-4 h-4 mr-2" />
                {t("settings.inviteMember")}
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Joined</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Admin</TableCell>
                    <TableCell>admin@plus.gg</TableCell>
                    <TableCell><Badge>Owner</Badge></TableCell>
                    <TableCell className="text-text-mute">-</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="company" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">{t("settings.companyInfo")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-w-lg">
              <div className="space-y-2">
                <Label>{t("settings.companyName")}</Label>
                <Input placeholder={t("settings.companyName")} />
              </div>
              <div className="space-y-2">
                <Label>{t("settings.website")}</Label>
                <Input placeholder="https://" />
              </div>
              <div className="space-y-2">
                <Label>{t("settings.contactPerson")}</Label>
                <Input placeholder={t("settings.contactPerson")} />
              </div>
              <div className="space-y-2">
                <Label>{t("settings.industry")}</Label>
                <Input placeholder={t("settings.industry")} />
              </div>
              <Button className="bg-mint text-ink hover:bg-mint-bright font-semibold">{t("settings.saveChanges")}</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
