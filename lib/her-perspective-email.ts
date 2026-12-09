import { CONTACT_EMAIL } from "@/lib/contact";

export const HER_PERSPECTIVE_PDF_FILENAME =
  "Her Perspective Infographics March 2026.pdf";

export const HER_PERSPECTIVE_PDF_PUBLIC_PATH =
  "/downloads/her-perspective-infographics-march-2026.pdf";

export function herPerspectiveVisitorSubject() {
  return "Her Perspective 2026 infographics — Elastic Tree";
}

export function herPerspectivePdfUrl(siteUrl: string) {
  return `${siteUrl.replace(/\/$/, "")}${HER_PERSPECTIVE_PDF_PUBLIC_PATH}`;
}

export function herPerspectiveVisitorHtml(name: string, pdfUrl: string) {
  const safeName = name.trim() || "there";
  return `
    <p>Dear ${escapeHtml(safeName)},</p>
    <p>Thank you for your interest in <strong>Her Perspective</strong> — Elastic Tree’s survey of 3,414 women across 16 Indian cities.</p>
    <p>The infographic is attached to this email as a PDF. You can also open it here:<br />
    <a href="${escapeHtml(pdfUrl)}">${escapeHtml(pdfUrl)}</a></p>
    <p>If you would like to discuss the findings, or a related study, reply to this email or write to <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>
    <p>Warm regards,<br />
    Elastic Tree<br />
    <a href="https://www.elastictree.com">www.elastictree.com</a></p>
  `.trim();
}

export function herPerspectiveVisitorText(name: string, pdfUrl: string) {
  const safeName = name.trim() || "there";
  return [
    `Dear ${safeName},`,
    "",
    "Thank you for your interest in Her Perspective — Elastic Tree’s survey of 3,414 women across 16 Indian cities.",
    "",
    "The infographic is attached to this email as a PDF. You can also open it here:",
    pdfUrl,
    "",
    `If you would like to discuss the findings, or a related study, reply to this email or write to ${CONTACT_EMAIL}.`,
    "",
    "Warm regards,",
    "Elastic Tree",
    "www.elastictree.com",
  ].join("\n");
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
