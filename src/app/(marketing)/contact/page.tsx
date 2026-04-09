"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, MessageSquare, Clock, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function ContactPage() {
  const { t } = useI18n();

  return (
    <>
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 py-20 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{t("contact.title")}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-indigo-100">
            {t("contact.subtitle")}
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-5">
            <div className="md:col-span-3">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>{t("contact.form.title")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>{t("contact.form.company")}</Label>
                      <Input placeholder={t("contact.form.company")} />
                    </div>
                    <div className="space-y-2">
                      <Label>{t("contact.form.person")}</Label>
                      <Input placeholder={t("contact.form.person")} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>{t("contact.form.email")}</Label>
                    <Input type="email" placeholder="you@company.com" />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("contact.form.game")}</Label>
                    <Input placeholder={t("contact.form.game")} />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("contact.form.budget")}</Label>
                    <Select>
                      <SelectTrigger>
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
                    <Label>{t("contact.form.message")}</Label>
                    <Textarea placeholder={t("contact.form.message")} rows={4} />
                  </div>
                  <Button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700" size="lg">
                    {t("contact.form.submit")}
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="md:col-span-2 space-y-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{t("contact.expect.title")}</h3>
                <div className="mt-4 space-y-4">
                  {[
                    { icon: Clock, text: t("contact.expect.1") },
                    { icon: MessageSquare, text: t("contact.expect.2") },
                    { icon: Mail, text: t("contact.expect.3") },
                  ].map((item) => (
                    <div key={item.text} className="flex items-start gap-3">
                      <div className="bg-indigo-50 p-2 rounded-lg">
                        <item.icon className="w-4 h-4 text-indigo-600" />
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900">{t("contact.direct")}</h3>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-indigo-500" />
                    <span className="text-sm text-gray-600">contact@aplusjapan.co.jp</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900">{t("contact.office.title")}</h3>
                <div className="mt-4 space-y-4">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{t("contact.office.tokyo")}</p>
                    <div className="flex items-start gap-2 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-gray-400 mt-0.5 shrink-0" />
                      <p className="text-xs text-gray-500 whitespace-pre-line">{t("contact.office.tokyoAddr")}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{t("contact.office.shanghai")}</p>
                    <div className="flex items-start gap-2 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-gray-400 mt-0.5 shrink-0" />
                      <p className="text-xs text-gray-500 whitespace-pre-line">{t("contact.office.shanghaiAddr")}</p>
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
