import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CAFE_INFO } from "@/lib/constants";
import { Clock, Phone } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ContactPage() {
  const t = useTranslations("ContactPage");

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl font-bold mb-4">{t("title")}</h1>
        <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
      </div>

      <div className="grid grid-cols-1 justify-items-center">
        {/* Contact Information */}
        <div className="space-y-6 w-full sm:w-2/3 ">
          {/* <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span>{t("info.location")}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{CAFE_INFO.address}</p>
            </CardContent>
          </Card> */}

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-primary" />
                <span>{t("info.phone")}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p dir="ltr" className="text-muted-foreground">
                {CAFE_INFO.phone}
              </p>
            </CardContent>
          </Card>

          {/* <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-primary" />
                <span>{t("info.email")}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{CAFE_INFO.email}</p>
            </CardContent>
          </Card> */}

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-primary" />
                <span>{t("info.hours")}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-muted-foreground">
                <div className="flex justify-between">
                  <span dir="ltr">{CAFE_INFO.hours}</span>
                </div>
              </div>
              {/* <div className="space-y-2 text-muted-foreground">
                <div className="flex justify-between">
                  <span>{t("info.weekdays")}</span>
                  <span dir="ltr">{CAFE_INFO.hours.weekdays}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t("info.weekends")}</span>
                  <span dir="ltr">{CAFE_INFO.hours.weekends}</span>
                </div>
              </div> */}
            </CardContent>
          </Card>
        </div>

        {/* Map */}
        {/* <div>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>{t("map.title")}</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="aspect-video w-full">
                <iframe
                  src={CAFE_INFO.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-b-lg"
                />
              </div>
            </CardContent>
          </Card>
        </div> */}
      </div>

      {/* Additional Info */}
      <div className="mt-12 bg-primary-50 rounded-lg p-8 text-center">
        <h2 className="font-serif text-2xl font-bold mb-4">
          {t("additional.title")}
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto">
          {t("additional.text")}
        </p>
      </div>
    </div>
  );
}
