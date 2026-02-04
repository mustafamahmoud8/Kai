"use client";

import { ErrorBoundary } from "@/components/error-boundary";
import { LoadingSpinner } from "@/components/loading-spinner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { MENU_CATEGORIES } from "@/lib/constants";
import { MenuItem } from "@/lib/types";
import { useCartStore } from "@/store/cart-store";
import { Plus } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useTranslations } from "next-intl";

export default function MenuPage() {
  const t = useTranslations("MenuPage");
  const tCat = useTranslations("MENU_CATEGORIES");

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [loadingItems, setLoadingItems] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [items, setItems] = useState<MenuItem[]>([]);
  const { addItem } = useCartStore();

  useEffect(() => {
    const getMenu = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_LIVE_DASHBOARD_URL}/api/menu`
        );
        if (!res.ok) {
          toast.error(t("toast.noDataFound"));
        }
        const data = await res.json();
        setItems(data);
      } catch (error) {
        console.error(error);
        toast.error(t("toast.fetchError"));
      } finally {
        setIsLoading(false);
      }
    };
    getMenu();
  }, [setItems, t]);

  const filteredItems =
    selectedCategory === "all"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const handleAddToCart = async (item: MenuItem) => {
    setLoadingItems((prev) => new Set(prev).add(item._id));

    await new Promise((resolve) => setTimeout(resolve, 300));

    addItem(item);
    toast.success(t("card.addToCartSuccess"), {
      description: t("card.addToCartDescription", { itemName: item.name }),
    });

    setLoadingItems((prev) => {
      const newSet = new Set(prev);
      newSet.delete(item._id);
      return newSet;
    });
  };

  return (
    <ErrorBoundary>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            {t("title")}
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-6 md:mb-8">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            onClick={() => setSelectedCategory("all")}
            size="sm"
          >
            {t("filters.all")}
          </Button>
          {MENU_CATEGORIES.map((category) => (
            <Button
              key={category._id}
              variant={
                selectedCategory === category.slug ? "default" : "outline"
              }
              onClick={() => setSelectedCategory(category.slug)}
              size="sm"
            >
              {tCat(category.slug as string)}
            </Button>
          ))}
        </div>

        {isLoading ? (
          <div className="w-full h-full flex items-center justify-center">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="w-full h-full text-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {filteredItems.map((item) => (
                <Card
                  key={item._id}
                  className="overflow-hidden hover:shadow-lg transition-shadow pt-0"
                >
                  <div className="aspect-video relative">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                    {!item.available && (
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <Badge variant="secondary">
                          {t("card.outOfStock")}
                        </Badge>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-serif text-lg font-semibold">
                        {item.name}
                      </h3>
                      <span className="font-bold text-primary">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      {item.description}
                    </p>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <Button
                      onClick={() => handleAddToCart(item)}
                      disabled={!item.available || loadingItems.has(item._id)}
                      className="w-full"
                    >
                      {loadingItems.has(item._id) ? (
                        <LoadingSpinner size="sm" className="mr-2" />
                      ) : (
                        <Plus className="h-4 w-4 mr-2" />
                      )}
                      {loadingItems.has(item._id)
                        ? t("card.adding")
                        : t("card.add")}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
            {filteredItems.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  {t("card.noItemsFound")}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}
