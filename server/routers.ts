import { publicProcedure, router } from "./_core/trpc.js";
import { z } from "zod";
import { ENV } from "./_core/env.js";
import { buildTelegramMessage, inquiryMessageFits } from "../shared/inquiryMessage.js";

export { buildTelegramMessage } from "../shared/inquiryMessage.js";

export const inquiryInputSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(320),
  company: z.string().trim().max(160).optional().default(""),
  projectUrl: z.string().trim().url().max(500).optional().or(z.literal("")),
  description: z.string().trim().min(30).max(2000),
  situation: z.string().trim().min(1).max(50),
  stage: z.string().trim().min(1).max(50),
  timeline: z.string().trim().max(80).optional().default(""),
  budget: z.string().trim().max(80).optional().default(""),
  success: z.string().trim().max(2000).optional().default(""),
  consent: z.boolean().refine((value) => value === true, "Consent is required."),
  website: z.string().max(200).optional().default(""),
}).superRefine((input, ctx) => {
  if (!inquiryMessageFits(input)) {
    ctx.addIssue({
      code: "custom",
      path: ["description"],
      message: "This inquiry is too long to deliver. Please shorten the optional details or description.",
    });
  }
});

export async function sendTelegramNotification(input: z.infer<typeof inquiryInputSchema>) {
  if (!ENV.telegramBotToken || !ENV.telegramChatId) {
    throw new Error("Telegram notification configuration is incomplete");
  }

  if (!inquiryMessageFits(input)) {
    throw new Error("Inquiry is too long for Telegram delivery");
  }
  const response = await fetch(
    `https://api.telegram.org/bot${ENV.telegramBotToken}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: ENV.telegramChatId,
        text: buildTelegramMessage(input),
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Telegram notification failed (${response.status})`);
  }

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new Error("Telegram did not confirm delivery");
  }
  if (!result || typeof result !== "object" || !("ok" in result) || result.ok !== true) {
    throw new Error("Telegram did not confirm delivery");
  }
  return true;
}

export const appRouter = router({
  inquiries: router({
    create: publicProcedure
      .input(inquiryInputSchema)
      .mutation(async ({ input }) => {
        // Honeypot: if the hidden "website" field is filled, silently succeed
        if (input.website.trim()) return { success: true, notificationSent: false } as const;
        const notificationSent = await sendTelegramNotification(input);
        return { success: true, notificationSent } as const;
      }),
  }),
});

export type AppRouter = typeof appRouter;
