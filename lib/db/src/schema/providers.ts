import { pgTable, serial, text, boolean, jsonb, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { categoriesTable } from "./categories";

export const locationAreaEnum = ["Marigot", "Simpson Bay", "Grand Case", "Oyster Pond", "Cole Bay", "Other"] as const;

export const providersTable = pgTable("providers", {
  id: serial("id").primaryKey(),
  companyName: text("company_name").notNull(),
  taxId: text("tax_id"),
  location: text("location").notNull().$type<(typeof locationAreaEnum)[number]>(),
  address: text("address"),
  phone: text("phone"),
  email: text("email"),
  website: text("website"),
  categoryId: integer("category_id").notNull().references(() => categoriesTable.id),
  serviceTypes: jsonb("service_types").notNull().$type<string[]>(),
  descriptionEn: text("description_en"),
  descriptionFr: text("description_fr"),
  descriptionEs: text("description_es"),
  descriptionNl: text("description_nl"),
  verified: boolean("verified").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertProviderSchema = createInsertSchema(providersTable).omit({ id: true, createdAt: true, verified: true });
export type InsertProvider = z.infer<typeof insertProviderSchema>;
export type Provider = typeof providersTable.$inferSelect;
