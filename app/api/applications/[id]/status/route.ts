import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";
import { db } from "@/lib/db";
import { jobApplications, statusHistory } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";
import { updateStatusSchema } from "@/lib/validations/application.schema";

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
    const parsed = updateStatusSchema.parse(body);

    // Get current status
    const [current] = await db
      .select()
      .from(jobApplications)
      .where(
        and(
          eq(jobApplications.id, id),
          eq(jobApplications.userId, session.user.id)
        )
      )
      .limit(1);

    if (!current) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    // Update status
    const [updated] = await db
      .update(jobApplications)
      .set({ status: parsed.status })
      .where(eq(jobApplications.id, id))
      .returning();

    // Log status change
    await db.insert(statusHistory).values({
      applicationId: id,
      oldStatus: current.status,
      newStatus: parsed.status,
      notes: parsed.notes || null,
    });

    return NextResponse.json(updated);
  } catch (error: unknown) {
    if (error && typeof error === "object" && "issues" in error) {
      return NextResponse.json(
        { error: "Validation error", details: error },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Failed to update status" },
      { status: 500 }
    );
  }
}
