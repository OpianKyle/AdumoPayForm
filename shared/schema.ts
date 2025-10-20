import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  currency: text("currency").notNull().default("ZAR"),
  features: text("features").array().notNull(),
  recommended: text("recommended").default("false"),
  icon: text("icon").notNull(),
});

export const subscriptions = pgTable("subscriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  productId: varchar("product_id").notNull(),
  frequency: text("frequency").notNull(),
  collectionDay: text("collection_day").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date"),
  customerName: text("customer_name").notNull(),
  email: text("email").notNull(),
  contactNumber: text("contact_number").notNull(),
  mobileNumber: text("mobile_number").notNull(),
  accountNumber: text("account_number"),
  merchantReference: text("merchant_reference").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
});

export const insertSubscriptionSchema = createInsertSchema(subscriptions).omit({
  id: true,
  createdAt: true,
  merchantReference: true,
  status: true,
});

export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Subscription = typeof subscriptions.$inferSelect;
export type InsertSubscription = z.infer<typeof insertSubscriptionSchema>;

// Frequency options for subscriptions
export const frequencyOptions = [
  { value: "DAILY", label: "Daily", description: "Charged every day" },
  { value: "WEEKLY", label: "Weekly", description: "Charged every week on selected day" },
  { value: "MONTHLY", label: "Monthly", description: "Charged on selected day each month" },
  { value: "QUARTERLY", label: "Quarterly", description: "Charged every 3 months" },
  { value: "BIANNUALLY", label: "Bi-Annually", description: "Charged every 6 months" },
  { value: "ANNUALLY", label: "Annually", description: "Charged once per year" },
] as const;

// Customer information schema for form validation
export const customerInfoSchema = z.object({
  productId: z.string().min(1, "Please select a product"),
  frequency: z.string().min(1, "Please select a frequency"),
  collectionDay: z.string().min(1, "Please select a collection day"),
  startDate: z.string().min(1, "Please select a start date"),
  endDate: z.string().optional(),
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  contactNumber: z.string().min(10, "Please enter a valid contact number"),
  mobileNumber: z.string().min(10, "Please enter a valid mobile number"),
  accountNumber: z.string().optional(),
});

export type CustomerInfo = z.infer<typeof customerInfoSchema>;
