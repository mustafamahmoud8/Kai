export interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: "hot-drinks" | "cold-drinks" | "desserts" | "food";
  image: string;
  available: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  _id: string;
  customerName: string;
  tableNumber: number;
  items: CartItem[];
  total: number;
  status: "pending" | "preparing" | "ready" | "completed" | "cancelled";
  createdAt: Date;
}

export interface Offer {
  _id: string;
  title: string;
  description: string;
  discountPercentage: number;
  expiryDate: Date;
  active: boolean;
}

export interface AdminSession {
  isAuthenticated: boolean;
  username: string | null;
}

export type MenuCategory = {
  _id: string;
  name: string;
  slug: "hot-drinks" | "cold-drinks" | "desserts" | "food";
};
