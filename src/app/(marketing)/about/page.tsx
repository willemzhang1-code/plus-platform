"use client";

import { Card, CardContent } from "@/components/ui/card";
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
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 py-24 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            {t("about.hero.title")}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-indigo-100">
            {t("about.hero.subtitle")}
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-b bg-white py-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50">
                  <stat.icon className="h-5 w-5 text-indigo-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{t("about.company.title")}</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">{t("about.company.desc")}</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{t("about.why.title")}</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">{t("about.why.desc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Global Offices */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-gray-900">{t("about.offices.title")}</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {offices.map((office) => (
              <Card key={office.city} className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{office.flag}</span>
                    <h3 className="text-lg font-semibold text-gray-900">{office.city}</h3>
                  </div>
                  <div className="flex items-start gap-2 text-sm text-gray-500">
                    <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-indigo-500" />
                    <span className="whitespace-pre-line">{office.address}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Published Games */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-gray-900">{t("about.games.title")}</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {publishedGames.map((game) => (
              <Card key={game.name} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 mb-3">
                    <Gamepad2 className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm leading-snug">{game.name}</h3>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-xs text-gray-400">{game.type}</span>
                    <span className="text-xs text-gray-300">·</span>
                    <span className="text-xs text-gray-400">{game.year}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-gray-900">{t("about.partners.title")}</h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
            {partners.map((name) => (
              <div
                key={name}
                className="flex h-12 items-center justify-center rounded-xl bg-white px-6 shadow-sm border border-gray-100"
              >
                <span className="text-sm font-medium text-gray-600">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 py-20 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold">{t("marketing.cta.title")}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-100">
            {t("marketing.cta.subtitle")}
          </p>
          <div className="mt-8">
            <Button
              size="lg"
              render={<Link href="/contact" />}
              className="bg-white text-indigo-700 hover:bg-indigo-50 font-semibold px-8"
            >
              {t("marketing.nav.requestDemo")} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
