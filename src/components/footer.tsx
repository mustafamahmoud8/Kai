"use client";

import { CAFE_INFO } from "@/lib/constants";
import { Clock, Coffee, Phone } from "lucide-react";
import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("Footer");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground dark:bg-background text-background dark:text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Coffee className="h-6 w-6 text-primary" />
              <span className="font-serif font-bold text-lg">Kai</span>
            </div>
            <p className="text-muted-foreground text-sm">{t("tagline")}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("contactInfo")}</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              {/* <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>{CAFE_INFO.address}</span>
              </div> */}
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span dir="ltr">{CAFE_INFO.phone}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("hours")}</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <div>
                  <div>{CAFE_INFO.hours}</div>
                </div>
                {/* <div>
                  <div>
                    {t("weekdays")} {CAFE_INFO.hours.weekdays}
                  </div>
                  <div>
                    {t("weekends")} {CAFE_INFO.hours.weekends}
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-foreground mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>{t("copyright", { year: currentYear })}</p>
        </div>
      </div>
    </footer>
  );
}
