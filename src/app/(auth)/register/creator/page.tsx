"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useI18n, LanguageSwitcher } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/client";

export default function CreatorRegisterPage() {
  const router = useRouter();
  const { t } = useI18n();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [platform, setPlatform] = useState("");
  const [channelUrl, setChannelUrl] = useState("");
  const [language, setLanguage] = useState("");
  const [region, setRegion] = useState("");
  const [bio, setBio] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogleSignUp = async () => {
    setError("");
    const supabase = createClient();
    const redirectTo = `${window.location.origin}/api/auth/callback?role=CREATOR`;
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo },
    });
    if (oauthError) setError(oauthError.message);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role: "CREATOR",
          name: displayName,
          platform,
          channel_url: channelUrl,
          language: language,
          region,
          bio,
        },
      },
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError(t("auth.checkEmail") || "Check your email to confirm your account, then log in.");
      setLoading(false);
      return;
    }

    router.push("/creator");
    router.refresh();
  };

  const inputCls = "bg-ink border-ink-line text-foreground placeholder:text-text-dim";
  const labelCls = "text-xs uppercase tracking-[0.14em] text-text-dim";

  return (
    <div className="w-full max-w-md rounded-2xl border border-ink-line bg-ink-card p-8 shadow-2xl">
      <div className="flex justify-end mb-2">
        <LanguageSwitcher />
      </div>
      <div className="text-center pb-2">
        <div className="inline-flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_12px_rgba(52,211,153,0.6)]" />
          <span className="text-3xl font-medium tracking-tight text-foreground font-[family-name:var(--font-fraunces)]">
            Plus
          </span>
        </div>
        <h1 className="mt-5 text-xl font-medium text-foreground">{t("auth.registerCreator")}</h1>
        <p className="text-sm text-text-mute mt-1">{t("auth.registerCreatorDesc")}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 mt-6">
        {error && (
          <div className="rounded-md border border-destructive/40 bg-destructive/10 text-destructive text-sm px-4 py-3">
            {error}
          </div>
        )}
        <Button
          type="button"
          variant="outline"
          className="w-full border-ink-line bg-ink hover:bg-ink-card text-foreground"
          size="lg"
          onClick={handleGoogleSignUp}
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          {t("auth.googleSignUp")}
        </Button>
        <div className="relative">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-ink-line" /></div>
          <div className="relative flex justify-center text-xs uppercase tracking-[0.18em]">
            <span className="bg-ink-card px-2 text-text-dim">{t("auth.or")}</span>
          </div>
        </div>
        <div className="space-y-2">
          <Label className={labelCls}>{t("auth.displayName")}</Label>
          <Input
            placeholder={t("auth.displayName")}
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            required
            className={inputCls}
          />
        </div>
        <div className="space-y-2">
          <Label className={labelCls}>{t("auth.email")}</Label>
          <Input
            type="email"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={inputCls}
          />
        </div>
        <div className="space-y-2">
          <Label className={labelCls}>{t("auth.password")}</Label>
          <Input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className={inputCls}
          />
        </div>
        <div className="space-y-2">
          <Label className={labelCls}>{t("auth.platform")}</Label>
          <Select value={platform} onValueChange={(v) => v && setPlatform(v)}>
            <SelectTrigger className="bg-ink border-ink-line text-foreground">
              <SelectValue placeholder={t("auth.platform")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="youtube">YouTube</SelectItem>
              <SelectItem value="twitch">Twitch</SelectItem>
              <SelectItem value="tiktok">TikTok</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label className={labelCls}>{t("auth.channelUrl")}</Label>
          <Input
            placeholder="https://youtube.com/c/yourchannel"
            value={channelUrl}
            onChange={(e) => setChannelUrl(e.target.value)}
            className={inputCls}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className={labelCls}>{t("auth.language")}</Label>
            <Select value={language} onValueChange={(v) => v && setLanguage(v)}>
              <SelectTrigger className="bg-ink border-ink-line text-foreground"><SelectValue placeholder={t("auth.language")} /></SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="fr">French</SelectItem>
                <SelectItem value="de">German</SelectItem>
                <SelectItem value="es">Spanish</SelectItem>
                <SelectItem value="ja">Japanese</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className={labelCls}>{t("auth.region")}</Label>
            <Select value={region} onValueChange={(v) => v && setRegion(v)}>
              <SelectTrigger className="bg-ink border-ink-line text-foreground"><SelectValue placeholder={t("auth.region")} /></SelectTrigger>
              <SelectContent>
                <SelectItem value="NA">North America</SelectItem>
                <SelectItem value="EU">Europe</SelectItem>
                <SelectItem value="JP">Japan</SelectItem>
                <SelectItem value="SEA">Southeast Asia</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="space-y-2">
          <Label className={labelCls}>{t("auth.bio")}</Label>
          <Textarea
            placeholder={t("auth.bio")}
            rows={2}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className={inputCls}
          />
        </div>
        <Button
          type="submit"
          className="w-full bg-mint text-ink hover:bg-mint-bright font-semibold"
          size="lg"
          disabled={loading}
        >
          {loading ? "..." : t("auth.registerCreator")}
        </Button>
        <div className="text-center space-y-2 pt-2">
          <Link href="/register" className="text-sm text-mint hover:text-mint-bright transition-colors block">
            {t("auth.isPublisher")}
          </Link>
          <Link href="/login" className="text-sm text-text-mute hover:text-foreground transition-colors block">
            {t("auth.hasAccount")}
          </Link>
        </div>
      </form>
    </div>
  );
}
