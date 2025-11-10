import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { evaluationSchema, isSpam, type EvaluationPayload } from "@/lib/eval-schema";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const raw = await request.json();
    const parsed = evaluationSchema.parse(raw);

    if (isSpam(parsed)) {
      return NextResponse.json({ ok: false, error: "spam_detected" }, { status: 400 });
    }

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      request.headers.get("x-real-ip") ??
      null;

    const payload: EvaluationPayload & { ip: string | null; receivedAt: string } = {
      ...parsed,
      ip,
      receivedAt: new Date().toISOString(),
    };

    await notifyTeam(payload);

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ ok: false, error: "invalid_payload", issues: error.issues }, { status: 400 });
    }
    console.error("[api/evaluate]", error);
    return NextResponse.json({ ok: false, error: "server_error" }, { status: 500 });
  }
}

async function notifyTeam(payload: EvaluationPayload & { ip: string | null; receivedAt: string }) {
  const webhook = process.env.TEAM_EVAL_WEBHOOK;
  if (webhook) {
    await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "client-fit-assessment", payload }),
    }).catch((error) => {
      console.warn("[evaluate:webhook]", error);
    });
  }

  const teamEmail = process.env.TEAM_EVAL_EMAIL;
  if (teamEmail) {
    // TODO: استخدم nodemailer بإعداد SMTP حقيقي لإرسال بريد للفريق:
    // const transporter = nodemailer.createTransport({ ...smtpConfig });
    // await transporter.sendMail({ to: teamEmail, subject: "New Client Fit", text: JSON.stringify(payload, null, 2) });
  }

  // TODO: تكامل ERPNext أو أي نظام داخلي:
  // await fetch(process.env.TEAM_EVAL_ERPNEXT!, { method: "POST", headers: {...}, body: JSON.stringify(payload) });

  if (!webhook && !teamEmail) {
    console.info("[evaluate] Submission stored for review:", payload);
  }
}
