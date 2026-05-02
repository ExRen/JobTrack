import { z } from "zod/v4";

export const createApplicationSchema = z.object({
  companyName: z.string().min(1, "Company name is required").max(100),
  position: z.string().min(1, "Position is required").max(100),
  applyDate: z.date(),
  applicationUrl: z.string().url().optional().or(z.literal("")),
  source: z.string().min(1, "Source is required"),
  status: z.enum([
    "APPLIED",
    "SCREENING",
    "INTERVIEW",
    "OFFERING",
    "ACCEPTED",
    "REJECTED",
    "GHOSTED",
  ]),
  salaryRange: z.string().max(50).optional().or(z.literal("")),
  locationType: z.enum(["REMOTE", "HYBRID", "ONSITE"]),
  jobType: z.enum([
    "FULL_TIME",
    "PART_TIME",
    "CONTRACT",
    "INTERNSHIP",
    "FREELANCE",
    "MANAGEMENT_TRAINEE",
  ]),
  notes: z.string().max(500).optional().or(z.literal("")),
});

export const updateApplicationSchema = createApplicationSchema.partial();

export const updateStatusSchema = z.object({
  status: z.enum([
    "APPLIED",
    "SCREENING",
    "INTERVIEW",
    "OFFERING",
    "ACCEPTED",
    "REJECTED",
    "GHOSTED",
  ]),
  notes: z.string().max(300).optional(),
});

export type CreateApplicationInput = z.infer<typeof createApplicationSchema>;
export type UpdateApplicationInput = z.infer<typeof updateApplicationSchema>;
export type UpdateStatusInput = z.infer<typeof updateStatusSchema>;
