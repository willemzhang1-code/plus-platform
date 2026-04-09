"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 py-24 text-white sm:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl whitespace-pre-line">
            {t("marketing.hero.title")}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-indigo-100 sm:text-xl">
            {t("marketing.hero.subtitle")}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              render={<Link href="/contact" />}
              className="bg-white text-indigo-700 hover:bg-indigo-50 font-semibold px-8"
            >
              {t("marketing.hero.cta")} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={<Link href="/pricing" />}
              className="border-white/30 text-white hover:bg-white/10 px-8 bg-transparent"
            >
              {t("marketing.hero.learnMore")}
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-b bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              {t("marketing.howItWorks.title")}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
              {t("marketing.howItWorks.subtitle")}
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <div key={i} className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg">
                  <step.icon className="h-8 w-8" />
                </div>
                <span className="mt-4 inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                  {t("marketing.howItWorks.step")} {i + 1}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-gray-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-gray-500">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              {t("marketing.features.title")}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
              {t("marketing.features.subtitle")}
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <Card key={i} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50">
                    <feature.icon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold uppercase tracking-wider text-gray-400">
            {t("marketing.trusted")}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            {trustedBy.map((name) => (
              <div
                key={name}
                className="flex h-12 items-center justify-center rounded-xl bg-white px-6 shadow-sm border border-gray-100"
              >
                <span className="text-sm font-semibold text-gray-600">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            {t("marketing.cta.title")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-100">
            {t("marketing.cta.subtitle")}
          </p>
          <div className="mt-8">
            <Button
              size="lg"
              render={<Link href="/contact" />}
              className="bg-white text-indigo-700 hover:bg-indigo-50 font-semibold px-8"
            >
              {t("marketing.hero.cta")} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
