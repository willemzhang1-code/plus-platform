"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export default function CreatorSettingsPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-foreground font-[family-name:var(--font-fraunces)]">{t("creator.nav.settings")}</h1>
        <p className="text-text-mute mt-1">{t("settings.subtitle")}</p>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>{t("auth.displayName")}</Label>
            <Input placeholder={t("auth.displayName")} />
          </div>
          <div className="space-y-2">
            <Label>{t("auth.bio")}</Label>
            <Textarea placeholder={t("auth.bio")} rows={3} />
          </div>
          <div className="space-y-2">
            <Label>{t("auth.email")}</Label>
            <Input placeholder="you@email.com" type="email" />
          </div>
          <Button className="bg-mint text-ink hover:bg-mint-bright font-semibold">{t("common.save")}</Button>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Social Accounts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>YouTube Channel URL</Label>
            <Input placeholder="https://youtube.com/channel/..." />
          </div>
          <div className="space-y-2">
            <Label>Twitch Channel URL</Label>
            <Input placeholder="https://twitch.tv/..." />
          </div>
          <div className="space-y-2">
            <Label>TikTok Profile URL</Label>
            <Input placeholder="https://tiktok.com/@username" />
          </div>
          <div className="space-y-2">
            <Label>Twitter / X URL</Label>
            <Input placeholder="https://x.com/username" />
          </div>
          <Button className="bg-mint text-ink hover:bg-mint-bright font-semibold">{t("common.save")}</Button>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Payment Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Payment Method</Label>
            <Input placeholder="PayPal" />
          </div>
          <div className="space-y-2">
            <Label>PayPal Email</Label>
            <Input placeholder="you@email.com" type="email" />
          </div>
          <Button className="bg-mint text-ink hover:bg-mint-bright font-semibold">{t("common.save")}</Button>
        </CardContent>
      </Card>
    </div>
  );
}
