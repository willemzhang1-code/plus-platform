"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MapPin, ArrowRight, Gamepad2, Building2, Users, Calendar } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const publishedGames = [
  { name: "Blue Protocol: Star Resonance", type: "MMORPG", year: "2025" },
  { name: "Lord of Nazarick", type: "Mobile RPG", year: "2024" },
  { name: "One Punch Man: World", type: "Action", year: "2024" },
  { name: "Mirren: Star Legends", type: "Mobile RPG", year: "2024" },
];

const partners = ["Crunchyroll", "Perfect World Games", "BOKURA", "字节跳动", "万代南梦宫", "集英社", "bokura"];

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint-dim/40 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-mint-bright">
      <span className="h-1 w-1 rounded-full bg-mint" />
      {children}
    </span>
  );
}

export default function AboutPage() {
  const { t } = useI18n();

  const stats = [
    { icon: Calendar, value: "2019", label: t("about.stats.founded") },
    { icon: Building2, value: "3", label: t("about.stats.offices") },
    { icon: Users, value: "1,000+", label: t("about.stats.kocs") },
    { icon: Gamepad2, value: "4+", label: t("about.stats.games") },
  ];

  const offices = [
    {
      city: t("about.offices.tokyo"),
      address: t("about.offices.tokyoAddr"),
      flag: "🇯🇵",
    },
    {
      city: t("about.offices.shanghai"),
      address: t("about.offices.shanghaiAddr"),
      flag: "🇨🇳",
    },
    {
      city: t("about.offices.singapore"),
      address: t("about.offices.singaporeAddr"),
      flag: "🇸🇬",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-background py-28 text-center">
        <div className="pointer-events-none absolute inset-0 opacity-50">
          <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-mint/10 blur-[140px]" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Pill>About Plus</Pill>
          <h1 className="mt-8 text-5xl font-medium tracking-tight text-foreground sm:text-6xl">
            {t("about.hero.title")}
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg text-text-mid leading-relaxed">
            {t("about.hero.subtitle")}
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-ink-line bg-ink-alt py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`text-center ${i > 0 ? "md:border-l md:border-ink-line" : ""}`}
              >
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-mint/30 bg-mint-dim/40 text-mint">
                  <stat.icon className="h-4 w-4" />
                </div>
                <p className="text-3xl font-medium text-foreground font-[family-name:var(--font-fraunces)]">{stat.value}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-text-dim">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="bg-background py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 md:grid-cols-2">
            <div>
              <Pill>Mission</Pill>
              <h2 className="mt-5 text-3xl font-medium text-foreground">{t("about.company.title")}</h2>
              <p className="mt-5 text-text-mute leading-relaxed">{t("about.company.desc")}</p>
            </div>
            <div>
              <Pill>Why us</Pill>
              <h2 className="mt-5 text-3xl font-medium text-foreground">{t("about.why.title")}</h2>
              <p className="mt-5 text-text-mute leading-relaxed">{t("about.why.desc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Global Offices */}
      <section className="border-t border-ink-line bg-ink-alt py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Pill>Global Footprint</Pill>
            <h2 className="mt-5 text-3xl font-medium text-foreground sm:text-4xl">{t("about.offices.title")}</h2>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {offices.map((office) => (
              <div
                key={office.city}
                className="rounded-2xl border border-ink-line bg-ink-card p-6 transition-colors hover:border-mint/40"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{office.flag}</span>
                  <h3 className="text-lg font-medium text-foreground">{office.city}</h3>
                </div>
                <div className="flex items-start gap-2 text-sm text-text-mute">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-mint" />
                  <span className="whitespace-pre-line leading-relaxed">{office.address}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Published Games */}
      <section className="border-t border-ink-line bg-background py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Pill>Track Record</Pill>
            <h2 className="mt-5 text-3xl font-medium text-foreground sm:text-4xl">{t("about.games.title")}</h2>
          </div>
          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line sm:grid-cols-2 lg:grid-cols-4">
            {publishedGames.map((game) => (
              <div key={game.name} className="bg-ink-card p-6 transition-colors hover:bg-ink">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-mint/30 bg-mint-dim/40 text-mint mb-4">
                  <Gamepad2 className="h-4 w-4" />
                </div>
                <h3 className="font-medium text-foreground text-sm leading-snug">{game.name}</h3>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-xs text-text-dim">{game.type}</span>
                  <span className="text-xs text-text-dim">·</span>
                  <span className="text-xs text-text-dim">{game.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="border-t border-ink-line bg-ink-alt py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Pill>Partners</Pill>
            <h2 className="mt-5 text-3xl font-medium text-foreground sm:text-4xl">{t("about.partners.title")}</h2>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            {partners.map((name) => (
              <div
                key={name}
                className="flex h-12 items-center justify-center rounded-full border border-ink-line bg-ink-card px-6"
              >
                <span className="text-sm text-text-mid">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-ink-line bg-background py-28 text-center">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint/10 blur-[140px]" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-medium text-foreground sm:text-5xl">{t("marketing.cta.title")}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-text-mute">
            {t("marketing.cta.subtitle")}
          </p>
          <div className="mt-10">
            <Button
              size="lg"
              render={<Link href="/contact" />}
              className="bg-mint text-ink hover:bg-mint-bright font-semibold px-8"
            >
              {t("marketing.nav.requestDemo")} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
