"use client";

import { Coffee, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import { cn } from "@/lib/utils";
import { Link, usePathname } from "@/i18n/navigation";
import { ThemeToggler } from "./layout/theme-toggler";
import LanguageToggler from "./layout/language-toggler";
import { useTranslations } from "next-intl";

export function Navbar() {
  const t = useTranslations("Navigation");
  const pathname = usePathname();
  const totalItems = useCartStore((state) => state.getTotalItems());

  const navigation = [
    { name: t("home"), href: "/" },
    { name: t("menu"), href: "/menu" },
    { name: t("about"), href: "/about" },
    { name: t("contact"), href: "/contact" },
  ];

  return (
    <nav className="bg-background shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <Coffee className="h-8 w-8 text-primary" />
            <span className="font-serif font-bold text-xl">Kai</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  pathname === item.href ? "text-primary" : ""
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right section*/}
          <div className="flex items-center gap-4">
            <ThemeToggler />
            <LanguageToggler />
            {/* Cart */}
            <Link href="/order" className="max-md:hidden">
              <Button
                variant="outline"
                size="icon"
                className="relative bg-transparent"
              >
                <ShoppingCart className="h-4 w-4" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
