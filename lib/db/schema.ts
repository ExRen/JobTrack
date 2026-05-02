import {
  pgTable,
  text,
  timestamp,
  pgEnum,
  index,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createId } from "./utils";

// ─── Enums ─────────────────────────────────────────────────

export const applicationStatusEnum = pgEnum("application_status", [
  "APPLIED",
  "SCREENING",
  "INTERVIEW",
  "OFFERING",
  "ACCEPTED",
  "REJECTED",
  "GHOSTED",
]);

export const applicationSourceEnum = pgEnum("application_source", [
  "LINKEDIN",
  "JOBSTREET",
  "GLINTS",
  "KALIBRR",
  "INDEED",
  "COMPANY_WEBSITE",
  "REFERRAL",
  "OTHER",
]);

export const locationTypeEnum = pgEnum("location_type", [
  "REMOTE",
  "HYBRID",
  "ONSITE",
]);

export const jobTypeEnum = pgEnum("job_type", [
  "FULL_TIME",
  "PART_TIME",
  "CONTRACT",
  "INTERNSHIP",
  "FREELANCE",
  "MANAGEMENT_TRAINEE",
]);

// ─── Whitelist Table ───────────────────────────────────────

export const whitelist = pgTable("whitelist", {
  id: text("id").primaryKey().$defaultFn(createId),
  email: text("email").notNull().unique(),
  addedBy: text("added_by"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// ─── Job Application Table ────────────────────────────────

export const jobApplications = pgTable(
  "job_applications",
  {
    id: text("id").primaryKey().$defaultFn(createId),
    userId: text("user_id").notNull(),

    // Core Fields
    companyName: text("company_name").notNull(),
    position: text("position").notNull(),
    applyDate: timestamp("apply_date", { withTimezone: true }).notNull(),
    applicationUrl: text("application_url"),
    source: text("source").notNull().default("OTHER"),
    status: applicationStatusEnum("status").notNull().default("APPLIED"),

    // Additional Info
    salaryRange: text("salary_range"),
    locationType: locationTypeEnum("location_type").notNull().default("ONSITE"),
    jobType: jobTypeEnum("job_type").notNull().default("FULL_TIME"),
    notes: text("notes"),

    // Timestamps
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index("idx_job_applications_user_id").on(table.userId),
    index("idx_job_applications_status").on(table.status),
    index("idx_job_applications_apply_date").on(table.applyDate),
  ]
);

// ─── Status History Table ──────────────────────────────────

export const statusHistory = pgTable(
  "status_history",
  {
    id: text("id").primaryKey().$defaultFn(createId),
    applicationId: text("application_id")
      .notNull()
      .references(() => jobApplications.id, { onDelete: "cascade" }),

    oldStatus: applicationStatusEnum("old_status"),
    newStatus: applicationStatusEnum("new_status").notNull(),
    notes: text("notes"),
    changedAt: timestamp("changed_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("idx_status_history_application_id").on(table.applicationId),
  ]
);

// ─── Relations ─────────────────────────────────────────────

export const jobApplicationsRelations = relations(
  jobApplications,
  ({ many }) => ({
    statusHistory: many(statusHistory),
  })
);

export const statusHistoryRelations = relations(statusHistory, ({ one }) => ({
  application: one(jobApplications, {
    fields: [statusHistory.applicationId],
    references: [jobApplications.id],
  }),
}));

// ─── Custom Sources Table ──────────────────────────────────

export const customSources = pgTable(
  "custom_sources",
  {
    id: text("id").primaryKey().$defaultFn(createId),
    userId: text("user_id").notNull(),
    name: text("name").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("idx_custom_sources_user_id").on(table.userId),
  ]
);

// ─── Types ─────────────────────────────────────────────────

export type JobApplication = typeof jobApplications.$inferSelect;
export type NewJobApplication = typeof jobApplications.$inferInsert;
export type StatusHistory = typeof statusHistory.$inferSelect;
export type NewStatusHistory = typeof statusHistory.$inferInsert;
export type Whitelist = typeof whitelist.$inferSelect;
export type CustomSource = typeof customSources.$inferSelect;
