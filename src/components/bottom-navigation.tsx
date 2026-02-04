"use client";

import { Home, Menu, ShoppingCart, Info, Phone } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { cn } from "@/lib/utils";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export function BottomNavigation() {
  const t = useTranslations("Navigation");

  const bottomNavigation = [
    { name: t("home"), href: "/", icon: Home },
    { name: t("menu"), href: "/menu", icon: Menu },
    { name: t("order"), href: "/order", icon: ShoppingCart },
    { name: t("about"), href: "/about", icon: Info },
    { name: t("contact"), href: "/contact", icon: Phone },
  ];

  const pathname = usePathname();
  const totalItems = useCartStore((state) => state.getTotalItems());

  // Don't show bottom navigation on admin pages
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-muted md:hidden z-50">
      <div className="grid grid-cols-5 h-16">
        {bottomNavigation.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          const isOrderPage = item.href === "/order";

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center space-y-1 text-xs font-medium transition-colors relative",
                isActive
                  ? "text-primary bg-primary/5"
                  : "text-muted-foreground hover:text-primary hover:bg-muted"
              )}
            >
              <div className="relative">
                <Icon className="h-5 w-5" />
                {isOrderPage && totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full h-4 w-4 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </div>
              <span className="truncate">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
