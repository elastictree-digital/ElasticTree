/** Ethos Pulse — employee engagement and HR studies (Elastic Tree). */

const ETHOS_PULSE_LIVE = "https://ethos-web-production-fd4dd006.up.railway.app/login";

/** Paths that collide with the marketing page or point at the retired Vercel app. */
const ETHOS_PULSE_RETIRED = new Set([
  "https://www.elastictree.com/ethos-pulse/login",
  "https://elastictree.com/ethos-pulse/login",
  "https://ethos-pulse.vercel.app/ethos-pulse/login",
  "https://ethos-pulse.vercel.app/login",
]);

const configuredEthos = process.env.NEXT_PUBLIC_ETHOS_PULSE_STUDIO_URL?.replace(/\/$/, "");

export const ETHOS_PULSE_STUDIO_URL =
  configuredEthos && !ETHOS_PULSE_RETIRED.has(configuredEthos)
    ? configuredEthos
    : ETHOS_PULSE_LIVE;

export const ethosPulseScored = [
  {
    title: "Full engagement",
    time: "About 15 min",
    desc: "Loyalty Index, four segments, 18 drivers, manager effectiveness, cohorts, and open comments.",
  },
  {
    title: "Pulse",
    time: "About 6 min",
    desc: "The same loyalty questions, so a short cycle stays comparable with the full study.",
  },
  {
    title: "Exit",
    time: "About 8 min",
    desc: "Why people leave and whether they would return. This score is not the Loyalty Index.",
  },
];

export const ethosPulseHrStudies = [
  "Onboarding",
  "eNPS",
  "Stay interview",
  "Inclusion",
  "Wellbeing",
  "Benefits",
  "Learning",
  "Change readiness",
  "Manager feedback",
  "Communications",
  "Workplace",
  "Psychosocial safety",
];

export const ethosPulseQuestionTypes = [
  "Single and multiple choice",
  "Dropdown and yes / no",
  "Ranking and card sort",
  "Rating scale and NPS",
  "Matrix and constant sum",
  "Short text, long text, number, email, and date",
];

export const ethosPulseEnterprise = [
  "A status link for the study, and one for each finished interview",
  "Name, department, and time only — no answers, and no email",
  "Viewers, the board PDF, and the AI summary wait until you release findings",
];
