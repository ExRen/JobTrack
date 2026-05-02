import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";
import { db } from "@/lib/db";
import { jobApplications, statusHistory } from "@/lib/db/schema";
import { eq, desc, asc, and, ilike, sql, or } from "drizzle-orm";
import { createApplicationSchema } from "@/lib/validations/application.schema";
import type { ApplicationStatus } from "@/lib/utils/status";

export async function GET(request: NextRequest) {
  const { data: session } = await auth.getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(request.url);
  const page = parseInt(url.searchParams.get("page") || "1");
  const limit = parseInt(url.searchParams.get("limit") || "20");
  const search = url.searchParams.get("search") || "";
  const status = url.searchParams.get("status") || "";
  const source = url.searchParams.get("source") || "";
  const sortBy = url.searchParams.get("sortBy") || "applyDate";
  const sortOrder = url.searchParams.get("sortOrder") || "desc";

  const offset = (page - 1) * limit;

  const conditions = [eq(jobApplications.userId, session.user.id)];

  if (search) {
    conditions.push(
      or(
        ilike(jobApplications.companyName, `%${search}%`),
        ilike(jobApplications.position, `%${search}%`)
      )!
    );
  }

  if (status) {
    conditions.push(eq(jobApplications.status, status as ApplicationStatus));
  }

  if (source) {
    conditions.push(eq(jobApplications.source, source));
  }

  const where = and(...conditions);

  const orderColumn =
    sortBy === "companyName"
      ? jobApplications.companyName
      : sortBy === "status"
        ? jobApplications.status
        : jobApplications.applyDate;

  const orderDir = sortOrder === "asc" ? asc(orderColumn) : desc(orderColumn);

  const [data, countResult] = await Promise.all([
    db
      .select()
      .from(jobApplications)
      .where(where)
      .orderBy(orderDir)
      .limit(limit)
      .offset(offset),
    db
      .select({ count: sql<number>`count(*)` })
      .from(jobApplications)
      .where(where),
  ]);

  return NextResponse.json({
    data,
    pagination: {
      page,
      limit,
      total: Number(countResult[0].count),
      totalPages: Math.ceil(Number(countResult[0].count) / limit),
    },
  });
}

export async function POST(request: NextRequest) {
  const { data: session } = await auth.getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (body.applyDate && typeof body.applyDate === "string") {
      body.applyDate = new Date(body.applyDate);
    }
    const parsed = createApplicationSchema.parse(body);

    const [application] = await db
      .insert(jobApplications)
      .values({
        ...parsed,
        userId: session.user.id,
        applicationUrl: parsed.applicationUrl || null,
        salaryRange: parsed.salaryRange || null,
        notes: parsed.notes || null,
      })
      .returning();

    // Create initial status history entry
    await db.insert(statusHistory).values({
      applicationId: application.id,
      newStatus: application.status!,
      notes: "Application created",
    });

    return NextResponse.json(application, { status: 201 });
  } catch (error: unknown) {
    if (error && typeof error === "object" && "issues" in error) {
      return NextResponse.json(
        { error: "Validation error", details: error },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Failed to create application" },
      { status: 500 }
    );
  }
}
