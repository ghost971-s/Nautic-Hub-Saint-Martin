import { pgTable, serial, text, boolean, jsonb, integer, timestamp, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { providersTable } from "./providers";

export const serviceTypeEnum = ["Rental", "Charter", "Repair", "Maintenance", "Chandlery", "Parts"] as const;

export const listingsTable = pgTable("listings", {
  id: serial("id").primaryKey(),
  providerId: integer("provider_id").notNull().references(() => providersTable.id),
  serviceType: text("service_type").notNull().$type<(typeof serviceTypeEnum)[number]>(),
  nameEn: text("name_en").notNull(),
  nameFr: text("name_fr"),
  nameEs: text("name_es"),
  nameNl: text("name_nl"),
  descriptionEn: text("description_en"),
  descriptionFr: text("description_fr"),
  descriptionEs: text("description_es"),
  descriptionNl: text("description_nl"),
  pricePerDay: numeric("price_per_day", { precision: 10, scale: 2 }),
  currency: text("currency").default("EUR"),
  available: boolean("available").notNull().default(true),
  imageUrl: text("image_url"),
  specs: jsonb("specs").$type<Record<string, unknown>>(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertListingSchema = createInsertSchema(listingsTable).omit({ id: true, createdAt: true });
export type InsertListing = z.infer<typeof insertListingSchema>;
export type Listing = typeof listingsTable.$inferSelect;
