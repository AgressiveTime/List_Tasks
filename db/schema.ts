import { int } from "drizzle-orm/mysql-core";
import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { title } from "process";

export const users = sqliteTable("users", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    email: text("email").notNull(),
});

export const posts = sqliteTable("posts", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    title: text("title").notNull(),
    content: text("content").notNull(),
    userId: integer("user_id").notNull().references(() => users.id),
});

export const tasks = sqliteTable("tasks", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("title").notNull(),
    description: text("description"),
    createdAt: integer("creatd_at", {mode: "timestamp"}).$defaultFn(() => new Date()),

});