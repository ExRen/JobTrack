import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";
import { db } from "@/lib/db";
import { jobApplications } from "@/lib/db/schema";
import { eq, sql, and, gte } from "drizzle-orm";
import { subDays, startOfWeek, format } from "date-fns";

export async function GET() {
  const { data: session } = await auth.getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = session.user.id;
  const userFilter = eq(jobApplications.userId, userId);

  // Total count
  const [totalResult] = await db
    .select({ count: sql<number>`count(*)` })
    .from(jobApplications)
    .where(userFilter);

  const total = Number(totalResult.count);

  // Status distribution
  const statusDistribution = await db
    .select({
      status: jobApplications.status,
      count: sql<number>`count(*)`,
    })
    .from(jobApplications)
    .where(userFilter)
    .groupBy(jobApplications.status);

  const statusMap: Record<string, number> = {};
  statusDistribution.forEach((s) => {
    statusMap[s.status!] = Number(s.count);
  });

  // Source distribution
  const sourceDistribution = await db
    .select({
      source: jobApplications.source,
      count: sql<number>`count(*)`,
    })
    .from(jobApplications)
    .where(userFilter)
    .groupBy(jobApplications.source);

  // Weekly applications (last 8 weeks)
  const eightWeeksAgo = subDays(new Date(), 56);
  const weeklyData = await db
    .select({
      week: sql<string>`to_char(date_trunc('week', ${jobApplications.applyDate}), 'YYYY-MM-DD')`,
      count: sql<number>`count(*)`,
    })
    .from(jobApplications)
    .where(and(userFilter, gte(jobApplications.applyDate, eightWeeksAgo)))
    .groupBy(sql`date_trunc('week', ${jobApplications.applyDate})`)
    .orderBy(sql`date_trunc('week', ${jobApplications.applyDate})`);

  // Calculate metrics
  const inProgress =
    (statusMap["APPLIED"] || 0) +
    (statusMap["SCREENING"] || 0) +
    (statusMap["INTERVIEW"] || 0) +
    (statusMap["OFFERING"] || 0);

  const responded = total - (statusMap["APPLIED"] || 0) - (statusMap["GHOSTED"] || 0);
  const responseRate = total > 0 ? Math.round((responded / total) * 100) : 0;

  const accepted = statusMap["ACCEPTED"] || 0;
  const successRate = total > 0 ? Math.round((accepted / total) * 100) : 0;

  // Recent 5 applications
  const recent = await db
    .select()
    .from(jobApplications)
    .where(userFilter)
    .orderBy(sql`${jobApplications.createdAt} desc`)
    .limit(5);

  return NextResponse.json({
    total,
    inProgress,
    responseRate,
    successRate,
    statusDistribution: statusDistribution.map((s) => ({
      name: s.status,
      value: Number(s.count),
    })),
    sourceDistribution: sourceDistribution.map((s) => ({
      name: s.source,
      value: Number(s.count),
    })),
    weeklyData: weeklyData.map((w) => ({
      week: w.week,
      count: Number(w.count),
    })),
    recent,
  });
}
