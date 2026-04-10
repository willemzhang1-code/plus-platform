"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  BarChart3,
  Users,
  Zap,
  Target,
  Globe,
  MessageSquare,
  ArrowRight,
  Link as LinkIcon,
  Megaphone,
  TrendingUp,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";

const trustedBy = ["字节跳动", "bokura", "万代南梦宫", "集英社"];

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint-dim/40 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-mint-bright">
      <span className="h-1 w-1 rounded-full bg-mint" />
      {children}
    </span>
  );
}

export default function HomePage() {
  const { t } = useI18n();

  const stats = [
    { value: "1,000+", label: t("marketing.stats.kocPool") },
    { value: "40.9%", label: t("marketing.stats.conversion") },
    { value: "2x", label: t("marketing.stats.retention") },
    { value: "CPS", label: t("marketing.stats.performance") },
  ];

  const steps = [
    {
      icon: LinkIcon,
      title: t("marketing.howItWorks.step1.title"),
      description: t("marketing.howItWorks.step1.desc"),
    },
    {
      icon: Megaphone,
      title: t("marketing.howItWorks.step2.title"),
      description: t("marketing.howItWorks.step2.desc"),
    },
    {
      icon: TrendingUp,
      title: t("marketing.howItWorks.step3.title"),
      description: t("marketing.howItWorks.step3.desc"),
    },
  ];

  const features = [
    {
      icon: Target,
      title: t("marketing.features.performance.title"),
      description: t("marketing.features.performance.desc"),
    },
    {
      icon: Users,
      title: t("marketing.features.matching.title"),
      description: t("marketing.features.matching.desc"),
    },
    {
      icon: BarChart3,
      title: t("marketing.features.analytics.title"),
      description: t("marketing.features.analytics.desc"),
    },
    {
      icon: Zap,
      title: t("marketing.features.campaign.title"),
      description: t("marketing.features.campaign.desc"),
    },
    {
      icon: Globe,
      title: t("marketing.features.payment.title"),
      description: t("marketing.features.payment.desc"),
    },
    {
      icon: MessageSquare,
      title: t("marketing.features.bilingual.title"),
      description: t("marketing.features.bilingual.desc"),
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background py-28 sm:py-36">
        {/* subtle radial mint glow */}
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-mint/10 blur-[140px]" />
        </div>
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Pill>KOC × Game Publishing</Pill>
          <h1 className="mt-8 text-4xl font-medium tracking-tight text-foreground sm:text-6xl lg:text-7xl whitespace-pre-line leading-[1.05]">
            {t("marketing.hero.title")}
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg text-text-mid leading-relaxed">
            {t("marketing.hero.subtitle")}
          </p>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              render={<Link href="/contact" />}
              className="bg-mint text-ink hover:bg-mint-bright font-semibold px-8"
            >
              {t("marketing.hero.cta")} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={<Link href="/pricing" />}
              className="border-ink-line bg-transparent text-foreground hover:bg-ink-card hover:text-foreground px-8"
            >
              {t("marketing.hero.learnMore")}
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-ink-line bg-ink-alt py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`text-center ${i > 0 ? "md:border-l md:border-ink-line" : ""}`}
              >
                <p className="text-4xl font-medium text-mint font-[family-name:var(--font-fraunces)]">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-text-dim">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-background py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Pill>{t("marketing.howItWorks.title")}</Pill>
            <h2 className="mt-6 text-4xl font-medium text-foreground sm:text-5xl">
              {t("marketing.howItWorks.title")}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-text-mute">
              {t("marketing.howItWorks.subtitle")}
            </p>
          </div>
          <div className="mt-20 grid gap-10 md:grid-cols-3">
            {steps.map((step, i) => (
              <div
                key={i}
                className="relative rounded-2xl border border-ink-line bg-ink-card p-8 transition-colors hover:border-mint/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-mint/30 bg-mint-dim/40 text-mint">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs uppercase tracking-[0.18em] text-text-dim font-[family-name:var(--font-fraunces)]">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-medium text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm text-text-mute leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="border-t border-ink-line bg-ink-alt py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Pill>Platform</Pill>
            <h2 className="mt-6 text-4xl font-medium text-foreground sm:text-5xl">
              {t("marketing.features.title")}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-text-mute">
              {t("marketing.features.subtitle")}
            </p>
          </div>
          <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <div
                key={i}
                className="bg-ink-card p-8 transition-colors hover:bg-ink"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-mint/30 bg-mint-dim/40 text-mint">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-medium text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-text-mute leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="border-t border-ink-line bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-text-dim">
            {t("marketing.trusted")}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {trustedBy.map((name) => (
              <div
                key={name}
                className="flex h-12 items-center justify-center rounded-full border border-ink-line bg-ink-card px-6"
              >
                <span className="text-sm font-medium text-text-mid">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden border-t border-ink-line bg-ink-alt py-28">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint/10 blur-[140px]" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Pill>Ready when you are</Pill>
          <h2 className="mt-6 text-4xl font-medium text-foreground sm:text-5xl">
            {t("marketing.cta.title")}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-text-mute">
            {t("marketing.cta.subtitle")}
          </p>
          <div className="mt-10">
            <Button
              size="lg"
              render={<Link href="/contact" />}
              className="bg-mint text-ink hover:bg-mint-bright font-semibold px-8"
            >
              {t("marketing.hero.cta")} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
