import { NextResponse } from "next/server";
import { tasks } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      total: tasks.length,
      tasks,
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}
