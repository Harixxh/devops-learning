import 'dotenv/config';

import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { timestamp } from 'drizzle-orm/gel-core';
import { pgTable, varchar } from 'drizzle-orm/pg-core';

const sql = neon(process.env.DATABASE_URL);

const db = drizzle(sql);

export { db, sql };
export const users = pgTable('users', {
    id: serial('id').primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    password: varchar('password', { length: 255 }).notNull(),
    role: varchar('role', { length: 50 }).notNull().default('user'),
    created_at: timestamp().defaultNow().notNull(),

    created_at: timestamp().defaultNow().notNull(),
});
