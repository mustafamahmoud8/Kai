"use client";

import type React from "react";

import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/cart-store";
import { useOrderStore } from "@/store/order-store";
import { orderSchema } from "@/lib/validations";
import { ErrorBoundary } from "@/components/error-boundary";
import { LoadingSpinner } from "@/components/loading-spinner";
import { Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import Image from "next/image";
import { cn } from "@/lib/utils";
import OrderCard from "./order-card";
import { Order } from "@/lib/types";
import { useLocale, useTranslations } from "next-intl";

type OrderFormData = z.infer<typeof orderSchema>;

export default function OrderPage() {
  const t = useTranslations("OrderPage");
  const locale = useLocale();

  const { items, updateQuantity, removeItem, clearCart, getTotalPrice } =
    useCartStore();
  const { orders, addOrder, updateOrder } = useOrderStore();
  const orderIds = orders.map((order) => order._id);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchSpecificOrders = async (orderIds: string[]) => {
      if (orderIds.length === 0) {
        return;
      }

      const idsString = orderIds.join(",");

      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_LIVE_DASHBOARD_URL}/api/orders?ids=${idsString}`
        );

        if (!res.ok) {
          throw new Error(t("toast.fetchError"));
        }

        const fetchedOrders = await res.json();

        useOrderStore.setState((state) => ({
          orders: state.orders.map((existingOrder) => {
            const updatedOrder = fetchedOrders.find(
              (o: Order) => o._id === existingOrder._id
            );
            return updatedOrder || existingOrder;
          }),
        }));
      } catch (error) {
        console.error("Error fetching specific orders:", error);
      }
    };

    const interval = setInterval(() => {
      fetchSpecificOrders(orderIds);
    }, 5000);

    return () => clearInterval(interval);
  }, [orderIds, t]);

  const [formData, setFormData] = useState<OrderFormData>({
    customerName: "",
    tableNumber: 1,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleEdit = (order: Order) => {
    setEditingOrder(order);
    setFormData({
      customerName: order.customerName,
      tableNumber: order.tableNumber,
    });
    useCartStore.setState({ items: order.items });

    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (items.length === 0) {
      toast.error(t("toast.cartEmpty"), {
        description: t("toast.cartEmptyDescription"),
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const validatedData = orderSchema.parse(formData);

      const fd = new FormData();
      fd.append("customerName", validatedData.customerName);
      fd.append("tableNumber", String(validatedData.tableNumber));
      fd.append("items", JSON.stringify(items));
      fd.append("total", String(getTotalPrice()));
      fd.append("status", "pending");

      let res;
      if (editingOrder) {
        res = await fetch(
          `${process.env.NEXT_PUBLIC_LIVE_DASHBOARD_URL}/api/orders?id=${editingOrder._id}`,
          {
            method: "PUT",
            body: fd,
          }
        );
        if (!res.ok) throw new Error(t("toast.updateError"));
        const order = await res.json();

        updateOrder(order._id, order);
        toast.success(t("toast.updateSuccess"));
      } else {
        res = await fetch(
          `${process.env.NEXT_PUBLIC_LIVE_DASHBOARD_URL}/api/orders`,
          {
            method: "POST",
            body: fd,
          }
        );
        if (!res.ok) throw new Error(t("toast.submitError"));
        const order = await res.json();

        addOrder(order);
        toast.success(t("toast.submitSuccess"));
      }

      clearCart();
      setFormData({
        customerName: "",
        tableNumber: 1,
      });
      setErrors({});
      setEditingOrder(null);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.issues.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(newErrors);
        toast.error(t("toast.validationError"), {
          description: t("toast.validationDescription"),
        });
      } else {
        toast.error(t("toast.submitError"), {
          description: String(error),
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ErrorBoundary>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 space-y-4">
        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-6 md:mb-8 text-center">
          {t("yourOrder")}
        </h1>

        <div
          ref={formRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8"
        >
          {/* Cart Items */}
          <Card>
            <CardHeader>
              <CardTitle>{t("cart.title")}</CardTitle>
            </CardHeader>
            <CardContent>
              {items.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  {t("cart.empty")}
                </p>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item._id}
                      className="flex items-center space-x-4 p-3 md:p-4 border rounded-lg"
                    >
                      <div className="relative w-12 h-12 md:w-16 md:h-16 ">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          fill
                          className="object-cover rounded"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {t("cart.each", {
                            price: `$${item.price.toFixed(2)}`,
                          })}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            updateQuantity(item._id, item.quantity - 1)
                          }
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            updateQuantity(item._id, item.quantity + 1)
                          }
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeItem(item._id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}

                  <Separator />
                  <div className="flex justify-between items-center font-bold text-lg">
                    <span>{t("cart.total")}</span>
                    <span>${getTotalPrice().toFixed(2)}</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Order Form */}
          <Card>
            <CardHeader>
              <CardTitle>{t("form.title")}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {t("form.subtitle")}
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="customerName">
                    {t("form.fullNameLabel")}
                  </Label>
                  <Input
                    id="customerName"
                    placeholder={t("form.fullNamePlaceholder")}
                    value={formData.customerName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        customerName: e.target.value,
                      })
                    }
                    className={errors.customerName ? "border-red-500" : ""}
                  />
                  {errors.customerName && (
                    <p className="text-sm text-red-500">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tableNumber">
                    {t("form.tableNumberLabel")}
                  </Label>
                  <Select
                    value={formData.tableNumber.toString()}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        tableNumber: Number.parseInt(value),
                      })
                    }
                  >
                    <SelectTrigger
                      dir={locale === "ar" ? "rtl" : "ltr"}
                      className={cn(
                        "w-full",
                        errors.tableNumber ? "border-red-500" : ""
                      )}
                    >
                      <SelectValue
                        placeholder={t("form.tableNumberPlaceholder")}
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 20 }, (_, i) => i + 1).map(
                        (tableNum) => (
                          <SelectItem
                            key={tableNum}
                            value={tableNum.toString()}
                          >
                            {t("form.tables.table", { tableNumber: tableNum })}
                          </SelectItem>
                        )
                      )}
                    </SelectContent>
                  </Select>
                  {errors.tableNumber && (
                    <p className="text-sm text-red-500">{errors.tableNumber}</p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    {t("form.tableNote")}
                  </p>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={items.length === 0 || isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <LoadingSpinner size="sm" className="mr-2" />
                      {editingOrder ? t("form.updating") : t("form.submitting")}
                    </>
                  ) : editingOrder ? (
                    t("form.updateButton")
                  ) : (
                    t("form.submitButton")
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 space-y-4">
          <div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold mb-6 md:mb-8 text-center">
              {t("orders.title")}
            </h1>
          </div>
          {orders.length > 0 &&
            orders.map((order) => (
              <OrderCard key={order._id} order={order} onEdit={handleEdit} />
            ))}
        </div>
      </div>
    </ErrorBoundary>
  );
}
