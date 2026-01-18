import { PgTable, serial, text, timestamp, pgEnum, pgTable, boolean, integer } from "drizzle-orm/pg-core";

export const customers = pgTable("customers", {
    id: serial("id").primaryKey(),

    // Link to Kinde user(optional)
    kindeUserId: text("kinde_user_id").unique(),

    email: text("email").notNull().unique(),
    phoneNumber: text("phone_number").notNull(),

    address: text("address").notNull(),

    customerNumber: text("customer_number").unique(),

    isActive: boolean("is_active").default(true),

    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
});


export const subscribers = pgTable("subscribers", {
    id: serial("id").primaryKey(),
    email: text("email").notNull().unique(),

    // Marketing fields
    source: text("source"), // "footer", "checkout", "popup"
    isActive: boolean("is_active").default(true),

    // Optional link to customer
    customerId: integer("customer_id").references(() => customers.id),

    subscribedAt: timestamp("subscribed_at").defaultNow(),
    unsubscribedAt: timestamp("unsubscribed_at"),
});
