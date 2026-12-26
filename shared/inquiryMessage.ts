/**
 * A plain-text lead message. Telegram accepts up to 4,096 characters.
 * UTF-16 code-unit length is conservative for non-BMP Unicode (including emoji).
 * Never truncate buyer text: reject oversize messages before delivery instead.
 */
export const MAX_TELEGRAM_MESSAGE_LENGTH = 4096;

type InquiryMessageInput = {
  name: string;
  email: string;
  company?: string;
  projectUrl?: string;
  description: string;
  situation: string;
  stage: string;
  timeline?: string;
  budget?: string;
  success?: string;
};

export function buildTelegramMessage(input: InquiryMessageInput): string {
  const value = (text?: string) => text?.trim() || "n/a";
  const line = (emoji: string, label: string, text?: string) =>
    `${emoji} ${label}: ${value(text)}`;

  return [
    "🔔 New Inquiry: The Web3 Wizard Labs",
    "",
    line("👤", "Name", input.name),
    line("📧", "Email", input.email),
    line("🏢", "Company", input.company),
    line("🔗", "URL", input.projectUrl),
    "",
    line("📌", "Situation", input.situation),
    line("📍", "Stage", input.stage),
    line("⏱", "Timeline", input.timeline),
    line("💰", "Budget", input.budget),
    "",
    "📝 What they want to build:",
    value(input.description),
    "",
    "✅ What success looks like:",
    value(input.success),
  ].join("\n");
}

export function inquiryMessageFits(input: InquiryMessageInput): boolean {
  return buildTelegramMessage(input).length <= MAX_TELEGRAM_MESSAGE_LENGTH;
}
