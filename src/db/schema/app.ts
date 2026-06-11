import { relations } from "drizzle-orm";
import { integer, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";

const timestamps = {
    createdAt: timestamp('created-at').defaultNow().notNull(),
    updatedAt: timestamp('updated-at').defaultNow().$onUpdate(() => new Date()).notNull()
}

export const departments = pgTable('departmentss',{
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    code: varchar('code', {length: 50}).notNull().unique(),
    name: varchar('name',{ length: 200}).notNull(),
    description: varchar('desc', { length: 255}),
    ...timestamps
});

export const subjects = pgTable('subjects',{
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    departmentId: integer('departmentId').notNull().references(() => departments.id, { onDelete: 'restrict'}),
    name: varchar('name',{ length: 200}).notNull(),
    code: varchar('code', {length: 50}).notNull().unique(),
    description: varchar('desc', { length: 255}),
    ...timestamps
})

const departmentRelation = relations(departments, ({many}) => (
    {
        subjects: many(subjects)
    }
));

const subjectRelation = relations(subjects, ({one,many}) => (
    {
        department: one(departments, {
            fields: [subjects.departmentId],
            references: [departments.id],
        })
    }
));

export type Department = typeof departments.$inferSelect;
export type NewDepartment = typeof departments.$inferInsert;

export type Subject = typeof subjects.$inferSelect;
export type NewSubject = typeof subjects.$inferInsert;