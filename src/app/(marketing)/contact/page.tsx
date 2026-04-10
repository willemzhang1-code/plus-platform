"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, MessageSquare, Clock, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n";

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint-dim/40 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-mint-bright">
      <span className="h-1 w-1 rounded-full bg-mint" />
      {children}
    </span>
  );
}

export default function ContactPage() {
  const { t } = useI18n();

  return (
    <>
      <section className="relative overflow-hidden bg-background py-24 text-center">
        <div className="pointer-events-none absolute inset-0 opacity-50">
          <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-mint/10 blur-[140px]" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Pill>Contact</Pill>
          <h1 className="mt-8 text-5xl font-medium tracking-tight text-foreground sm:text-6xl">{t("contact.title")}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-text-mid">
            {t("contact.subtitle")}
          </p>
        </div>
      </section>

      <section className="border-t border-ink-line bg-ink-alt py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-5">
            <div className="md:col-span-3">
              <div className="rounded-2xl border border-ink-line bg-ink-card p-8">
                <h2 className="text-2xl font-medium text-foreground">{t("contact.form.title")}</h2>
                <div className="mt-8 space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-[0.14em] text-text-dim">{t("contact.form.company")}</Label>
                      <Input placeholder={t("contact.form.company")} className="bg-ink border-ink-line text-foreground placeholder:text-text-dim" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-[0.14em] text-text-dim">{t("contact.form.person")}</Label>
                      <Input placeholder={t("contact.form.person")} className="bg-ink border-ink-line text-foreground placeholder:text-text-dim" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-[0.14em] text-text-dim">{t("contact.form.email")}</Label>
                    <Input type="email" placeholder="you@company.com" className="bg-ink border-ink-line text-foreground placeholder:text-text-dim" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-[0.14em] text-text-dim">{t("contact.form.game")}</Label>
                    <Input placeholder={t("contact.form.game")} className="bg-ink border-ink-line text-foreground placeholder:text-text-dim" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-[0.14em] text-text-dim">{t("contact.form.budget")}</Label>
                    <Select>
                      <SelectTrigger className="bg-ink border-ink-line text-foreground">
                        <SelectValue placeholder={t("contact.form.budget")} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="<5k">{t("contact.budget.<5k")}</SelectItem>
                        <SelectItem value="5k-10k">{t("contact.budget.5k-10k")}</SelectItem>
                        <SelectItem value="10k-25k">{t("contact.budget.10k-25k")}</SelectItem>
                        <SelectItem value="25k+">{t("contact.budget.25k+")}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-[0.14em] text-text-dim">{t("contact.form.message")}</Label>
                    <Textarea placeholder={t("contact.form.message")} rows={4} className="bg-ink border-ink-line text-foreground placeholder:text-text-dim" />
                  </div>
                  <Button className="w-full bg-mint text-ink hover:bg-mint-bright font-semibold" size="lg">
                    {t("contact.form.submit")}
                  </Button>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 space-y-10">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-text-dim">{t("contact.expect.title")}</h3>
                <div className="mt-5 space-y-4">
                  {[
                    { icon: Clock, text: t("contact.expect.1") },
                    { icon: MessageSquare, text: t("contact.expect.2") },
                    { icon: Mail, text: t("contact.expect.3") },
                  ].map((item) => (
                    <div key={item.text} className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-mint/30 bg-mint-dim/40 text-mint">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <p className="text-sm text-text-mid mt-1.5 leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-text-dim">{t("contact.direct")}</h3>
                <div className="mt-5">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-mint" />
                    <span className="text-sm text-text-mid">contact@aplusjapan.co.jp</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-text-dim">{t("contact.office.title")}</h3>
                <div className="mt-5 space-y-5">
                  <div>
                    <p className="text-sm font-medium text-foreground">{t("contact.office.tokyo")}</p>
                    <div className="flex items-start gap-2 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-mint mt-0.5 shrink-0" />
                      <p className="text-xs text-text-mute whitespace-pre-line leading-relaxed">{t("contact.office.tokyoAddr")}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{t("contact.office.shanghai")}</p>
                    <div className="flex items-start gap-2 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-mint mt-0.5 shrink-0" />
                      <p className="text-xs text-text-mute whitespace-pre-line leading-relaxed">{t("contact.office.shanghaiAddr")}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
