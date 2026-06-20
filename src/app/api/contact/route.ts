import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      { error: "Validation failed", errors: fieldErrors },
      { status: 422 }
    );
  }

  const { name, email, message } = parsed.data;

  // In a real app this would enqueue an email or persist to a database.
  // We deliberately do NOT send real email unless credentials are configured.
  const receipt = `ND-${Date.now().toString(36).toUpperCase()}`;

  return NextResponse.json(
    {
      success: true,
      receipt,
      message: `Thanks ${name}, we received your message (${message.length} chars). We'll reply to ${email} within one business day.`,
      receivedAt: new Date().toISOString(),
    },
    { status: 201 }
  );
}

export async function GET() {
  return NextResponse.json({
    endpoint: "/api/contact",
    method: "POST",
    schema: {
      name: "string (2–80 chars)",
      email: "string (valid email)",
      message: "string (10–2000 chars)",
    },
  });
}
