import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function AboutPage() {
  const t = useTranslations("AboutPage");

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl font-bold mb-4">{t("title")}</h1>
        <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
      </div>

      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="font-serif text-2xl font-bold mb-4">
            {t("story.heading")}
          </h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            {t("story.p1")}
          </p>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            {t("story.p2")}
          </p>
          <p className="text-muted-foreground leading-relaxed">
            {t("story.p3")}
          </p>
        </div>
        <div className="relative aspect-square">
          <Image
            src="/about.jpg"
            alt="Cafe owners"
            fill
            className="object-cover rounded-lg shadow-lg"
          />
        </div>
      </div>

      <div className="mb-16">
        <h2 className="font-serif text-2xl font-bold mb-8 text-center">
          {t("team.heading")}
        </h2>
        <div className="grid grid-cols-1 gap-8">
          <Card className="text-center">
            <CardContent className="pt-6">
              <Image
                src="/friendly-male-chef.png"
                alt={t("team.Ebrahim.name")}
                width={32}
                height={32}
                className="rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="font-serif text-lg font-semibold mb-2">
                {t("team.Ebrahim.name")}
              </h3>
              <p className="text-muted-foreground text-sm mb-2">
                {t("team.Ebrahim.role")}
              </p>
              <p className="text-muted-foreground text-sm">
                {t("team.Ebrahim.bio")}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="bg-primary/30 rounded-lg p-8 text-center">
        <h2 className="font-serif text-2xl font-bold mb-4">
          {t("mission.heading")}
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto">
          {t("mission.text")}
        </p>
      </div>
    </div>
  );
}
