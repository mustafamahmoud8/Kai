"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Order } from "@/lib/types";
import { format } from "date-fns";
import { Clock, DollarSign, Hash, Receipt, Tag, User } from "lucide-react";
import { useTranslations } from "next-intl";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useOrderStore } from "@/store/order-store";
import { useState } from "react";

const OrderCard = ({
  order,
  onEdit,
}: {
  order: Order;
  onEdit: (order: Order) => void;
}) => {
  const t = useTranslations("OrderPage.card");
  const [isLoading, setIsLoading] = useState(false);

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "preparing":
        return "bg-blue-100 text-blue-800";
      case "ready":
        return "bg-green-100 text-green-800";
      case "completed":
        return "bg-muted-foreground ";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-muted-foreground ";
    }
  };

  const handleCancel = async (orderId: string) => {
    try {
      setIsLoading(true);
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_LIVE_DASHBOARD_URL}/api/orders?id=${orderId}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "cancelled" }),
        }
      );

      if (!res.ok) throw new Error("Failed to cancel order");

      const updatedOrder: Order = await res.json();

      toast.success(t("toast.cancelSuccess"));

      useOrderStore.setState((state) => ({
        orders: state.orders.map((existingOrder) =>
          existingOrder._id === updatedOrder._id ? updatedOrder : existingOrder
        ),
      }));
    } catch (error) {
      console.error("Cancellation failed:", error);
      toast.error(t("toast.cancelFailed"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Accordion type="single" collapsible>
      <AccordionItem value={order._id} className="w-full">
        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 w-full pe-4">
          <AccordionTrigger className="w-full">
            <CardHeader className="pb-4 flex-1">
              <div className="flex justify-between items-center mb-4">
                <CardTitle className="flex items-center text-xl font-bold ">
                  <Tag className="h-5 w-5 mr-2 text-primary" />
                  {t("orderNumber", { id: order._id.slice(-6) })}
                </CardTitle>
                <div className="flex flex-col items-end space-y-2">
                  <Badge className={getStatusColor(order.status)}>
                    {t(`status.${order.status}`)}
                  </Badge>
                  <span className="font-extrabold text-2xl flex items-center">
                    <DollarSign className="h-5 w-5 mr-1" />
                    {order.total.toFixed(2)}
                  </span>
                </div>
              </div>
              <Separator />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>
                    {format(new Date(order.createdAt), "dd/MM/yyyy hh:mm a")}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span>{order.customerName}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Hash className="h-4 w-4 text-muted-foreground" />
                  <span className="font-semibold">
                    {t("tableNumber", { table: order.tableNumber })}
                  </span>
                </div>
              </div>
            </CardHeader>
          </AccordionTrigger>
          <AccordionContent>
            <Separator />
            <CardContent className="p-6">
              <div className="grid grid-cols-1 gap-8">
                {/* Order Items Section */}
                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-bold text-base sm:text-lg mb-3 flex items-center ">
                    <Receipt className="h-5 w-5 mr-2 text-primary" />
                    {t("orderItems")}
                  </h4>
                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div
                        key={item._id}
                        className="flex justify-between items-center p-3 bg-background rounded-md shadow-sm border border-muted"
                      >
                        <div className="flex-1">
                          <span className="font-semibold">{item.name}</span>
                          <span className="text-muted-foreground ml-2">
                            x{item.quantity}
                          </span>
                        </div>
                        <span className="font-bold ">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-end space-x-4 mt-6">
                <Button
                  variant="outline"
                  className="outline-primary border-primary text-primary"
                  onClick={() => handleCancel(order._id)}
                  disabled={order.status !== "pending" || isLoading}
                >
                  {isLoading ? t("cancelling") : t("cancelButton")}
                </Button>
                <Button
                  onClick={() => onEdit(order)}
                  disabled={order.status !== "pending" || isLoading}
                >
                  {isLoading ? t("updating") : t("updateButton")}
                </Button>
              </div>
            </CardContent>
          </AccordionContent>
        </Card>
      </AccordionItem>
    </Accordion>
  );
};

export default OrderCard;
