"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useI18n, LanguageSwitcher } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/client";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [role, setRole] = useState<"publisher" | "creator">("publisher");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { t } = useI18n();

  const handleGoogleLogin = async () => {
    setError("");
    const supabase = createClient();
    const roleParam = role === "creator" ? "CREATOR" : "PUBLISHER";
    const redirectTo = `${window.location.origin}/api/auth/callback?role=${roleParam}`;
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo,
        queryParams: {
          access_type: "offline",
          prompt: "consent",
        },
      },
    });
    if (oauthError) {
      setError(oauthError.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    const userRole = data.user?.user_metadata?.role;
    const redirect = searchParams.get("redirect");

    if (redirect) {
      router.push(redirect);
    } else if (userRole === "CREATOR") {
      router.push("/creator");
    } else if (userRole === "ADMIN") {
      router.push("/admin");
    } else {
      router.push("/dashboard");
    }

    router.refresh();
  };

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
        <h1 className="mt-5 text-xl font-medium text-foreground">{t("auth.welcomeBack")}</h1>
        <p className="text-sm text-text-mute mt-1">{t("auth.signInDesc")}</p>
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
          onClick={handleGoogleLogin}
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          {t("auth.googleSignIn")}
        </Button>
        <div className="relative">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-ink-line" /></div>
          <div className="relative flex justify-center text-xs uppercase tracking-[0.18em]">
            <span className="bg-ink-card px-2 text-text-dim">{t("auth.or")}</span>
          </div>
        </div>
        <div className="flex rounded-md border border-ink-line bg-ink p-1 gap-1">
          <button
            type="button"
            className={`flex-1 py-2 rounded text-sm font-medium transition-colors ${role === "publisher" ? "bg-mint-dim text-mint border border-mint/30" : "text-text-mute hover:text-foreground"}`}
            onClick={() => setRole("publisher")}
          >
            {t("auth.publisher")}
          </button>
          <button
            type="button"
            className={`flex-1 py-2 rounded text-sm font-medium transition-colors ${role === "creator" ? "bg-mint-dim text-mint border border-mint/30" : "text-text-mute hover:text-foreground"}`}
            onClick={() => setRole("creator")}
          >
            {t("auth.creator")}
          </button>
        </div>
        <div className="space-y-2">
          <Label className="text-xs uppercase tracking-[0.14em] text-text-dim">{t("auth.email")}</Label>
          <Input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="bg-ink border-ink-line text-foreground placeholder:text-text-dim"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-xs uppercase tracking-[0.14em] text-text-dim">{t("auth.password")}</Label>
          <Input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="bg-ink border-ink-line text-foreground placeholder:text-text-dim"
          />
        </div>
        <Button
          type="submit"
          className="w-full bg-mint text-ink hover:bg-mint-bright font-semibold"
          size="lg"
          disabled={loading}
        >
          {loading ? "..." : t("auth.signIn")}
        </Button>
        <div className="text-center space-y-2 pt-2">
          <Link href="/register" className="text-sm text-mint hover:text-mint-bright transition-colors block">
            {t("auth.createPublisher")}
          </Link>
          <Link href="/register/creator" className="text-sm text-mint hover:text-mint-bright transition-colors block">
            {t("auth.joinCreator")}
          </Link>
        </div>
      </form>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
