import { db } from "@/lib/database/prisma";

export const dynamic = "force-dynamic";

/** Liveness + database connectivity check (no configuration or error details exposed). */
export async function GET() {
  try {
    await db().$queryRaw`SELECT 1`;
    return Response.json({ status: "ok", database: "up" });
  } catch {
    return Response.json({ status: "degraded", database: "down" }, { status: 503 });
  }
}
