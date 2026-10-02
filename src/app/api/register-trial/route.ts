import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getDb, ensureTablesExist } from "@/lib/db";
import { sendTrialWelcomeEmail } from "@/lib/email";

const schema = z.object({
  name: z.string().min(2).max(100).trim(),
  email: z.string().email().toLowerCase().trim(),
  company: z.string().min(2).max(200).trim(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input.", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { name, email, company } = parsed.data;
    const sql = getDb();

    await ensureTablesExist();

    // Check for existing account
    const existing = await sql`SELECT id FROM users WHERE email = ${email}`;
    if (existing.length > 0) {
      return NextResponse.json(
        { error: "An account with this email already exists. Check your inbox for your token." },
        { status: 409 }
      );
    }

    // Insert user and return generated token
    const rows = await sql`
      INSERT INTO users (name, email, company)
      VALUES (${name}, ${email}, ${company})
      RETURNING token::text
    `;

    const token = rows[0].token as string;

    // Best-effort welcome email. The registration is already committed to the
    // DB above, and onboarding is handled manually (AdminCLI), so a failed or
    // unconfigured email (e.g. missing RESEND_API_KEY) must NOT fail the request.
    try {
      await sendTrialWelcomeEmail({ name, email, token });
    } catch (emailErr) {
      console.error("[register-trial] welcome email failed (non-fatal):", emailErr);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[register-trial]", err);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
