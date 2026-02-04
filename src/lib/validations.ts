import { z } from "zod";

export const menuItemSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long"),
  description: z
    .string()
    .min(1, "Description is required")
    .max(500, "Description too long"),
  price: z.number().min(0.01, "Price must be greater than 0"),
  category: z.enum(["hot-drinks", "cold-drinks", "desserts", "food"]),
  available: z.boolean(),
  image: z.string().url({ message: "Image URL must be a valid URL." }),
});

// A new schema for client-side form data (excluding the image file)
export const clientMenuItemSchema = menuItemSchema.omit({ image: true });

export const orderSchema = z.object({
  customerName: z.string().min(1, "Name is required").max(100, "Name too long"),
  tableNumber: z
    .number()
    .min(1, "Table number is required")
    .max(50, "Invalid table number"),
});

export const offerSchema = z.object({
  title: z.string().min(1, "Title is required").max(100, "Title too long"),
  description: z
    .string()
    .min(1, "Description is required")
    .max(300, "Description too long"),
  discountPercentage: z
    .number()
    .min(1, "Discount must be at least 1%")
    .max(100, "Discount cannot exceed 100%"),
  expiryDate: z.date().min(new Date(), "Expiry date must be in the future"),
});

export const adminLoginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});
