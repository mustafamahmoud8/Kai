import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Coffee, Heart, Users } from "lucide-react";
import { ErrorBoundary } from "@/components/error-boundary";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("HomePage");

  return (
    <ErrorBoundary>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-primary-50 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h1 className="font-serif text-3xl md:text-4xl lg:text-6xl font-bold mb-4 md:mb-6">
                {t("hero.title")}
              </h1>
              <p className="text-base md:text-lg text-muted-foreground mb-6 md:mb-8 leading-relaxed">
                {t("hero.subtitle")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/menu">
                  <Button size="lg" className="w-full sm:w-auto">
                    {t("hero.menuButton")}
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto bg-transparent"
                  >
                    {t("hero.contactButton")}
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative order-first lg:order-last">
              <Image
                src="/cozy-cafe.png"
                alt="Cozy cafe interior"
                fill
                className="rounded-lg shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold mb-4">
              {t("features.title")}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("features.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Coffee className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-serif text-xl font-semibold mb-2">
                  {t("features.artisanalCoffee.title")}
                </h3>
                <p className="text-muted-foreground">
                  {t("features.artisanalCoffee.description")}
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-serif text-xl font-semibold mb-2">
                  {t("features.madeWithLove.title")}
                </h3>
                <p className="text-muted-foreground">
                  {t("features.madeWithLove.description")}
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-serif text-xl font-semibold mb-2">
                  {t("features.communityHub.title")}
                </h3>
                <p className="text-muted-foreground">
                  {t("features.communityHub.description")}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold mb-4">
            {t("cta.title")}
          </h2>
          <p className="text-lg mb-8 opacity-90">{t("cta.subtitle")}</p>
          <Link href="/menu">
            <Button variant="secondary" size="lg">
              {t("cta.exploreMenuButton")}
            </Button>
          </Link>
        </div>
      </section>
    </ErrorBoundary>
  );
}
