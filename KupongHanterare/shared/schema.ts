import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  lunch: integer("lunch").notNull().default(10),
  coffee: integer("coffee").notNull().default(10),
});

export const insertUserSchema = createInsertSchema(users).pick({
  name: true,
});

export const useCouponSchema = z.object({
  id: z.string(),
  type: z.enum(["lunch", "coffee"]),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type UseCouponRequest = z.infer<typeof useCouponSchema>;
