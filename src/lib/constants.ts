import type { MenuCategory } from "./types";

export const MENU_CATEGORIES: MenuCategory[] = [
  { _id: "1", name: "Hot Drinks", slug: "hot-drinks" },
  { _id: "2", name: "Cold Drinks", slug: "cold-drinks" },
  { _id: "3", name: "Desserts", slug: "desserts" },
  { _id: "4", name: "Food", slug: "food" },
];

export const ORDER_STATUSES = [
  { value: "pending", label: "Pending" },
  { value: "preparing", label: "Preparing" },
  { value: "ready", label: "Ready" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
] as const;

export const CAFE_INFO = {
  name: "Kai",
  address: "123 Coffee Street, Downtown, City 12345",
  phone: "+20 1227034772",
  email: "hello@kai-cafe.com",
  // hours: {
  //   weekdays: "12:00 AM - 12:00 PM",
  //   weekends: "12:00 AM - 12:00 PM",
  // },
  hours: "12:00 AM - 12:00 PM",
  // mapEmbedUrl:
  //   "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1234567890123!2d-74.0059413!3d40.7127753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ2LjAiTiA3NMKwMDAnMjEuNCJX!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus",
};
