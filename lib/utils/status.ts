export type ApplicationStatus =
  | "APPLIED"
  | "SCREENING"
  | "INTERVIEW"
  | "OFFERING"
  | "ACCEPTED"
  | "REJECTED"
  | "GHOSTED";

export type ApplicationSource =
  | "LINKEDIN"
  | "JOBSTREET"
  | "GLINTS"
  | "KALIBRR"
  | "INDEED"
  | "COMPANY_WEBSITE"
  | "REFERRAL"
  | "OTHER";

export type LocationType = "REMOTE" | "HYBRID" | "ONSITE";

export type JobType =
  | "FULL_TIME"
  | "PART_TIME"
  | "CONTRACT"
  | "INTERNSHIP"
  | "FREELANCE"
  | "MANAGEMENT_TRAINEE";

export interface StatusConfig {
  label: string;
  color: string;
  bgColor: string;
  textColor: string;
  darkBgColor: string;
  darkTextColor: string;
  icon: string;
  order: number;
}

export const STATUS_CONFIG: Record<ApplicationStatus, StatusConfig> = {
  APPLIED: {
    label: "Applied",
    color: "#3B82F6",
    bgColor: "bg-blue-50",
    textColor: "text-blue-700",
    darkBgColor: "dark:bg-blue-950/50",
    darkTextColor: "dark:text-blue-300",
    icon: "Send",
    order: 0,
  },
  SCREENING: {
    label: "Screening",
    color: "#8B5CF6",
    bgColor: "bg-violet-50",
    textColor: "text-violet-700",
    darkBgColor: "dark:bg-violet-950/50",
    darkTextColor: "dark:text-violet-300",
    icon: "Eye",
    order: 1,
  },
  INTERVIEW: {
    label: "Interview",
    color: "#F59E0B",
    bgColor: "bg-amber-50",
    textColor: "text-amber-700",
    darkBgColor: "dark:bg-amber-950/50",
    darkTextColor: "dark:text-amber-300",
    icon: "Users",
    order: 2,
  },
  OFFERING: {
    label: "Offering",
    color: "#10B981",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-700",
    darkBgColor: "dark:bg-emerald-950/50",
    darkTextColor: "dark:text-emerald-300",
    icon: "Gift",
    order: 3,
  },
  ACCEPTED: {
    label: "Accepted",
    color: "#16A34A",
    bgColor: "bg-green-50",
    textColor: "text-green-700",
    darkBgColor: "dark:bg-green-950/50",
    darkTextColor: "dark:text-green-300",
    icon: "CheckCircle",
    order: 4,
  },
  REJECTED: {
    label: "Rejected",
    color: "#DC2626",
    bgColor: "bg-red-50",
    textColor: "text-red-700",
    darkBgColor: "dark:bg-red-950/50",
    darkTextColor: "dark:text-red-300",
    icon: "XCircle",
    order: 5,
  },
  GHOSTED: {
    label: "Ghosted",
    color: "#6B7280",
    bgColor: "bg-gray-50",
    textColor: "text-gray-700",
    darkBgColor: "dark:bg-gray-950/50",
    darkTextColor: "dark:text-gray-300",
    icon: "Ghost",
    order: 6,
  },
};

export const SOURCE_LABELS: Record<ApplicationSource, string> = {
  LINKEDIN: "LinkedIn",
  JOBSTREET: "Jobstreet",
  GLINTS: "Glints",
  KALIBRR: "Kalibrr",
  INDEED: "Indeed",
  COMPANY_WEBSITE: "Company Website",
  REFERRAL: "Referral",
  OTHER: "Other",
};

export const JOB_TYPE_LABELS: Record<JobType, string> = {
  FULL_TIME: "Full-time",
  PART_TIME: "Part-time",
  CONTRACT: "Contract",
  INTERNSHIP: "Internship",
  FREELANCE: "Freelance",
  MANAGEMENT_TRAINEE: "Management Trainee",
};

export const LOCATION_LABELS: Record<LocationType, string> = {
  REMOTE: "Remote",
  HYBRID: "Hybrid",
  ONSITE: "On-site",
};

export const ALL_STATUSES: ApplicationStatus[] = [
  "APPLIED",
  "SCREENING",
  "INTERVIEW",
  "OFFERING",
  "ACCEPTED",
  "REJECTED",
  "GHOSTED",
];

export const ALL_SOURCES: ApplicationSource[] = [
  "LINKEDIN",
  "JOBSTREET",
  "GLINTS",
  "KALIBRR",
  "INDEED",
  "COMPANY_WEBSITE",
  "REFERRAL",
  "OTHER",
];

export const ALL_LOCATIONS: LocationType[] = ["REMOTE", "HYBRID", "ONSITE"];

export const ALL_JOB_TYPES: JobType[] = [
  "FULL_TIME",
  "PART_TIME",
  "CONTRACT",
  "INTERNSHIP",
  "FREELANCE",
  "MANAGEMENT_TRAINEE",
];
