import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";
import { db } from "@/lib/db";
import { jobApplications } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";
import { updateApplicationSchema } from "@/lib/validations/application.schema";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { data: session } = await auth.getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const [application] = await db
    .select()
    .from(jobApplications)
    .where(
      and(eq(jobApplications.id, id), eq(jobApplications.userId, session.user.id))
    )
    .limit(1);

  if (!application) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(application);
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { data: session } = await auth.getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    const body = await request.json();
    if (body.applyDate && typeof body.applyDate === "string") {
      body.applyDate = new Date(body.applyDate);
    }
    const parsed = updateApplicationSchema.parse(body);

    const [updated] = await db
      .update(jobApplications)
      .set({
        ...parsed,
        applicationUrl: parsed.applicationUrl || null,
        salaryRange: parsed.salaryRange || null,
        notes: parsed.notes || null,
      })
      .where(
        and(
          eq(jobApplications.id, id),
          eq(jobApplications.userId, session.user.id)
        )
      )
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error: unknown) {
    if (error && typeof error === "object" && "issues" in error) {
      return NextResponse.json(
        { error: "Validation error", details: error },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Failed to update application" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { data: session } = await auth.getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const [deleted] = await db
    .delete(jobApplications)
    .where(
      and(eq(jobApplications.id, id), eq(jobApplications.userId, session.user.id))
    )
    .returning();

  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
