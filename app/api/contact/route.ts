import { readFile } from "node:fs/promises";
import path from "node:path";
import { CONTACT_EMAIL } from "@/lib/contact";
import {
  HER_PERSPECTIVE_PDF_FILENAME,
  HER_PERSPECTIVE_PDF_PATH,
  herPerspectiveVisitorHtml,
  herPerspectiveVisitorSubject,
  herPerspectiveVisitorText,
} from "@/lib/her-perspective-email";
import { clientIp, rateLimit, tooManyRequests } from "@/lib/rate-limit";

export const runtime = "nodejs";

type ContactPayload = {
  name?: string;
  company?: string;
  email?: string;
  message?: string;
  consent?: boolean;
  source?: string;
};

type ResendPayload = {
  from: string;
  to: string[];
  reply_to?: string;
  subject: string;
  html: string;
  text?: string;
  attachments?: { filename: string; content: string }[];
};

async function sendResendEmail(apiKey: string, payload: ResendPayload) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const detail = await res.text();
    console.error("Resend error:", detail);
    return false;
  }
  return true;
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  const limited = await rateLimit(`contact:${ip}`, {
    limit: 5,
    windowMs: 15 * 60_000,
  });
  if (!limited.success) return tooManyRequests(limited.resetMs);

  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = body.name?.trim();
  const company = body.company?.trim();
  const email = body.email?.trim();
  const source = body.source?.trim();
  const isLeadDownload = source === "her-perspective";
  const message =
    body.message?.trim() ||
    (isLeadDownload ? "Her Perspective infographic download" : "");

  if (!body.consent) {
    return Response.json(
      { error: "Privacy consent is required to send this form." },
      { status: 400 },
    );
  }

  if (!name || !company || !email || !message) {
    return Response.json({ error: "All fields are required." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        error: `Email delivery is not configured yet. Please write to ${CONTACT_EMAIL} directly.`,
      },
      { status: 503 },
    );
  }

  const to = process.env.CONTACT_TO_EMAIL ?? CONTACT_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Elastic Tree Website <onboarding@resend.dev>";

  if (isLeadDownload) {
    let pdf: Buffer;
    try {
      pdf = await readFile(path.join(process.cwd(), HER_PERSPECTIVE_PDF_PATH));
    } catch (err) {
      console.error("Her Perspective PDF missing:", err);
      return Response.json(
        { error: "The infographic is not available right now. Please try again later." },
        { status: 500 },
      );
    }

    const sentToVisitor = await sendResendEmail(apiKey, {
      from,
      to: [email],
      reply_to: CONTACT_EMAIL,
      subject: herPerspectiveVisitorSubject(),
      html: herPerspectiveVisitorHtml(name),
      text: herPerspectiveVisitorText(name),
      attachments: [
        {
          filename: HER_PERSPECTIVE_PDF_FILENAME,
          content: pdf.toString("base64"),
        },
      ],
    });

    if (!sentToVisitor) {
      return Response.json(
        { error: "We could not email the infographic. Please try again or write to us directly." },
        { status: 502 },
      );
    }
  }

  const html = `
    <h2>${isLeadDownload ? "Her Perspective download" : "New website enquiry"}</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Organisation:</strong> ${escapeHtml(company)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    ${source ? `<p><strong>Source:</strong> ${escapeHtml(source)}</p>` : ""}
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
  `;

  const notifiedTeam = await sendResendEmail(apiKey, {
    from,
    to: [to],
    reply_to: email,
    subject: isLeadDownload
      ? `Her Perspective download — ${name} (${company})`
      : `Website enquiry — ${name} (${company})`,
    html,
  });

  if (!notifiedTeam && !isLeadDownload) {
    return Response.json(
      { error: "We could not send your message. Please try again or email us directly." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true, emailed: isLeadDownload });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
