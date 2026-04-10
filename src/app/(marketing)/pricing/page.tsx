"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Check, X, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint-dim/40 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-mint-bright">
      <span className="h-1 w-1 rounded-full bg-mint" />
      {children}
    </span>
  );
}

export default function PricingPage() {
  const { t, tArray } = useI18n();

  const comparisonData = [
    {
      feature: { zh: "前期费用", en: "Upfront Cost" },
      plus: { zh: "无前期费用", en: "No upfront fees" },
      traditional: { zh: "高额固定费用", en: "High flat fees" },
      diy: { zh: "内部团队工资", en: "Internal team salary" },
    },
    {
      feature: { zh: "付费模式", en: "Payment Model" },
      plus: { zh: "按效果付费 (CPS)", en: "Performance-based (CPS)" },
      traditional: { zh: "按发布 / CPM 付费", en: "Pay per post / CPM" },
      diy: { zh: "无论效果固定支出", en: "Fixed costs regardless" },
    },
    {
      feature: { zh: "创作者网络", en: "Creator Network" },
      plus: { zh: "精选KOC网络", en: "Curated KOC network" },
      traditional: { zh: "大量但未筛选", en: "Large but unvetted" },
      diy: { zh: "从零开始", en: "Build from scratch" },
    },
    {
      feature: { zh: "销售归因", en: "Attribution" },
      plus: { zh: "实时推广码追踪", en: "Real-time promo code tracking" },
      traditional: { zh: "估算 / 延迟", en: "Estimated / delayed" },
      diy: { zh: "手动追踪", en: "Manual tracking" },
    },
    {
      feature: { zh: "双语支持", en: "Bilingual Support" },
      plus: true,
      traditional: false,
      diy: { zh: "取决于团队", en: "Depends on team" },
    },
    {
      feature: { zh: "活动管理", en: "Campaign Management" },
      plus: { zh: "全方位平台", en: "Full-service platform" },
      traditional: { zh: "基础报表", en: "Basic reporting" },
      diy: { zh: "Excel表格", en: "Spreadsheets" },
    },
    {
      feature: { zh: "风险", en: "Risk" },
      plus: { zh: "低 - 按效果付费", en: "Low - pay for results" },
      traditional: { zh: "高 - 预付费用", en: "High - pay upfront" },
      diy: { zh: "中等 - 时间投入", en: "Medium - time investment" },
    },
  ];

  const faqs = [
    {
      q: { zh: "什么是KOC？和KOL有什么区别？", en: "What is a KOC and how is it different from a KOL?" },
      a: {
        zh: "KOC（关键意见消费者）是通过真实使用体验创作内容的微型创作者。与拥有大量粉丝的KOL不同，KOC通常有更小但更活跃、更信任他们的社区。他们的推荐更真实自然，转化率更高，成本更低。",
        en: "A KOC (Key Opinion Consumer) is a micro-creator who generates authentic, experience-based content about products they genuinely use. Unlike KOLs who are large influencers with broad audiences, KOCs typically have smaller but more engaged and trusting communities, leading to higher conversion rates at lower cost.",
      },
    },
    {
      q: { zh: "Plus的服务费模式是怎样的？", en: "How does the service fee work?" },
      a: {
        zh: "我们的团队负责所有运营工作：筛选和审核创作者、管理创作者关系、制作推广 Brief、协调内容等。服务费按照实际人力投入计算，您可以在后台透明查看服务明细。",
        en: "Our team handles all operational work: sourcing and vetting creators, relationship management, campaign briefs, and content coordination. Service fees are based on actual manpower invested, with transparent tracking in your dashboard.",
      },
    },
    {
      q: { zh: "CPS佣金是如何计算的？", en: "How is the CPS commission calculated?" },
      a: {
        zh: "佣金基于创作者通过推广码带来的真实销售额按比例分成。当玩家使用创作者的推广码进行购买时，该笔销售会归因到对应创作者，您只需为这些经过验证的创作者驱动的销售支付佣金。",
        en: "The commission is based on revenue directly attributed to creator activity through unique promo codes. When a player uses a creator's code to make a purchase, that sale is attributed to the creator. You only pay commission on these verified, creator-driven sales.",
      },
    },
    {
      q: { zh: "什么类型的游戏最适合KOC营销？", en: "What types of games work best with KOC marketing?" },
      a: {
        zh: "KOC营销特别适合手游、长线运营游戏和有内购的游戏。RPG、策略、抽卡和模拟经营类游戏效果最好。但任何面向欧美玩家的游戏都能从真实的创作者推广中获益。",
        en: "KOC marketing works particularly well for mobile games, live-service games, and games with in-app purchases. RPG, strategy, gacha, and simulation games see the strongest results. However, any game targeting Western audiences can benefit from authentic creator promotion.",
      },
    },
    {
      q: { zh: "多快可以启动一个推广活动？", en: "How quickly can we launch a campaign?" },
      a: {
        zh: "大多数活动可以在1-2周内上线。第一周了解您的游戏、定义目标受众、匹配创作者。第二周专注于创作者入驻和首批内容发布。之后持续优化。",
        en: "Most campaigns can go live within 1-2 weeks. The first week involves understanding your game, defining target audiences, and matching with appropriate creators. The second week focuses on onboarding creators and launching initial content.",
      },
    },
  ];

  const locale = useI18n().locale;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-background py-28 text-center">
        <div className="pointer-events-none absolute inset-0 opacity-50">
          <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-mint/10 blur-[140px]" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Pill>Pricing</Pill>
          <h1 className="mt-8 text-5xl font-medium tracking-tight text-foreground sm:text-6xl">
            {t("pricing.hero.title")}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-text-mid">
            {t("pricing.hero.subtitle")}
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="border-t border-ink-line bg-ink-alt py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {/* KOC-Driven Card */}
            <div className="rounded-2xl border border-ink-line bg-ink-card p-8 transition-colors hover:border-mint/40">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mint">
                {t("pricing.koc.label")}
              </p>
              <h3 className="mt-3 text-2xl font-medium text-foreground">
                {t("pricing.koc.title")}
              </h3>
              <p className="mt-2 text-sm text-text-mute">
                {t("pricing.koc.subtitle")}
              </p>
              <div className="my-8 h-px bg-ink-line" />
              <ul className="space-y-4">
                {tArray("pricing.koc.items").map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                    <span className="text-sm text-text-mid">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CPS Commission Card */}
            <div className="relative rounded-2xl border border-mint/40 bg-ink-card p-8">
              <div className="absolute -top-3 left-8">
                <Pill>Recommended</Pill>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mint">
                {t("pricing.cps.label")}
              </p>
              <h3 className="mt-3 text-2xl font-medium text-foreground">
                {t("pricing.cps.title")}
              </h3>
              <p className="mt-2 text-sm text-text-mute">
                {t("pricing.cps.subtitle")}
              </p>
              <div className="my-8 h-px bg-ink-line" />
              <ul className="space-y-4">
                {tArray("pricing.cps.items").map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                    <span className="text-sm text-text-mid">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="border-t border-ink-line bg-background py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Pill>Comparison</Pill>
            <h2 className="mt-5 text-3xl font-medium text-foreground sm:text-4xl">
              {t("pricing.compare.title")}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-text-mute">
              {t("pricing.compare.subtitle")}
            </p>
          </div>

          <div className="mt-16 overflow-x-auto rounded-2xl border border-ink-line">
            <table className="w-full min-w-[600px] border-collapse">
              <thead className="bg-ink-alt">
                <tr>
                  <th className="py-5 px-6 text-left text-xs font-semibold uppercase tracking-[0.18em] text-text-dim">{t("pricing.compare.feature")}</th>
                  <th className="py-5 px-6 text-center text-xs font-semibold uppercase tracking-[0.18em] text-mint">Plus</th>
                  <th className="py-5 px-6 text-center text-xs font-semibold uppercase tracking-[0.18em] text-text-dim">{t("pricing.compare.traditional")}</th>
                  <th className="py-5 px-6 text-center text-xs font-semibold uppercase tracking-[0.18em] text-text-dim">{t("pricing.compare.diy")}</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, idx) => {
                  const featureText = typeof row.feature === "object" ? row.feature[locale] : row.feature;
                  const cells = [row.plus, row.traditional, row.diy];
                  return (
                    <tr key={idx} className="border-t border-ink-line">
                      <td className="py-5 px-6 text-sm font-medium text-foreground">{featureText}</td>
                      {cells.map((val, i) => (
                        <td key={i} className="py-5 px-6 text-center text-sm">
                          {val === true ? (
                            <Check className="mx-auto h-5 w-5 text-mint" />
                          ) : val === false ? (
                            <X className="mx-auto h-5 w-5 text-text-dim" />
                          ) : (
                            <span className={i === 0 ? "font-medium text-mint-bright" : "text-text-mute"}>
                              {typeof val === "object" ? val[locale] : val}
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-ink-line bg-ink-alt py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Pill>FAQ</Pill>
            <h2 className="mt-5 text-3xl font-medium text-foreground sm:text-4xl">
              {t("pricing.faq.title")}
            </h2>
          </div>
          <div className="mt-16 space-y-10">
            {faqs.map((faq, i) => (
              <div key={i} className="border-l-2 border-mint/30 pl-6">
                <h3 className="text-lg font-medium text-foreground">{faq.q[locale]}</h3>
                <p className="mt-3 text-text-mute leading-relaxed">{faq.a[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-ink-line bg-background py-24 text-center">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint/10 blur-[140px]" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-medium text-foreground sm:text-5xl">{t("pricing.cta.title")}</h2>
          <p className="mt-4 text-lg text-text-mute">
            {t("pricing.cta.subtitle")}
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
