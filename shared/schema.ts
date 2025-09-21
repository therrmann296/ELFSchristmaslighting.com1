import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, decimal, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const quoteRequests = pgTable("quote_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
  contactMethod: text("contact_method").notNull(),
  budget: text("budget").notNull(),
  hearAbout: text("hear_about").notNull(),
  ideas: text("ideas"),
  photoUrl: text("photo_url"),
  status: text("status").notNull().default("new"),
  contacted: boolean("contacted").notNull().default(false),
  completed: boolean("completed").notNull().default(false),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

// Enhanced validation schema with proper validation rules
export const insertQuoteRequestSchema = createInsertSchema(quoteRequests)
  .omit({
    id: true,
    createdAt: true,
  })
  .extend({
    name: z.string().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
    email: z.string().email("Please enter a valid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits").regex(/^[+]?[1-9][\d\s\-\(\)]{7,}$/, "Please enter a valid phone number"),
    address: z.string().min(5, "Please enter a complete address"),
    contactMethod: z.enum(["phone", "email", "text"], {
      errorMap: () => ({ message: "Please select a preferred contact method" })
    }),
    budget: z.enum(["1000-2000", "2000-3000", "3000-5000", "5000+"], {
      errorMap: () => ({ message: "Please select a budget range" })
    }),
    hearAbout: z.enum(["rock-flyer", "yard-sign", "referral", "google", "facebook", "other"], {
      errorMap: () => ({ message: "Please let us know how you heard about us" })
    }),
    ideas: z.string().optional().nullable(),
    photoUrl: z.string().optional().nullable()
  });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertQuoteRequest = z.infer<typeof insertQuoteRequestSchema>;
export type QuoteRequest = typeof quoteRequests.$inferSelect;

// Enums for frontend use
export const CONTACT_METHODS = ["phone", "email", "text"] as const;
export const BUDGET_RANGES = ["1000-2000", "2000-3000", "3000-5000", "5000+"] as const;
export const HEAR_ABOUT_OPTIONS = ["rock-flyer", "yard-sign", "referral", "google", "facebook", "other"] as const;
export const QUOTE_STATUSES = ["new", "contacted", "scheduled", "completed", "cancelled"] as const;
