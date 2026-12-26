import { afterEach, describe, expect, it, vi } from "vitest";

// Mock ENV so sendTelegramNotification sees valid config
vi.mock("./_core/env.js", () => ({
  ENV: { telegramBotToken: "test-token", telegramChatId: "test-chat-id" },
}));

import { buildTelegramMessage, inquiryInputSchema, sendTelegramNotification } from "./routers";
import { inquiryMessageFits, MAX_TELEGRAM_MESSAGE_LENGTH } from "../shared/inquiryMessage";

const valid = {
  name: "Khalid Test",
  email: "founder@example.com",
  company: "Example Labs",
  projectUrl: "",
  description: "I need a focused Web3 product with a clear first user journey and an AI agent component.",
  situation: "web3-mvp-development",
  stage: "prototype",
  timeline: "1-3-months",
  budget: "2k-10k",
  success: "A deployed AI agent and Solana integration with documented handover.",
  consent: true,
  website: "",
};

const oversizedLead = {
  ...valid,
  description: "d".repeat(2000),
  success: "s".repeat(2000),
};
const nearLimitBase = { ...oversizedLead, success: "x" };
const nearLimitLead = {
  ...nearLimitBase,
  success: "s".repeat(MAX_TELEGRAM_MESSAGE_LENGTH - buildTelegramMessage(nearLimitBase).length + 1),
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe("inquiryInputSchema", () => {
  it("accepts a complete inquiry", () => {
    expect(inquiryInputSchema.parse(valid)).toMatchObject(valid);
  });

  it("rejects missing consent", () => {
    expect(() => inquiryInputSchema.parse({ ...valid, consent: false })).toThrow();
  });

  it("accepts a honeypot value for the server to short-circuit safely", () => {
    expect(inquiryInputSchema.parse({ ...valid, website: "bot-filled" }).website).toBe("bot-filled");
  });

  it("rejects short project descriptions", () => {
    expect(() => inquiryInputSchema.parse({ ...valid, description: "Too short" })).toThrow();
  });

  it("rejects invalid email", () => {
    expect(() => inquiryInputSchema.parse({ ...valid, email: "not-an-email" })).toThrow();
  });

  it("rejects the complete message when individually valid text fields exceed Telegram's limit", () => {
    expect(oversizedLead.description).toHaveLength(2000);
    expect(oversizedLead.success).toHaveLength(2000);
    expect(buildTelegramMessage(oversizedLead).length).toBeGreaterThan(MAX_TELEGRAM_MESSAGE_LENGTH);
    expect(inquiryMessageFits(oversizedLead)).toBe(false);
    expect(() => inquiryInputSchema.parse(oversizedLead)).toThrow(/too long to deliver/);
  });

  it("accepts a whole message fitting exactly within the conservative limit", () => {
    expect(inquiryMessageFits(nearLimitLead)).toBe(true);
    const input = inquiryInputSchema.parse(nearLimitLead);
    expect(buildTelegramMessage(input)).toHaveLength(MAX_TELEGRAM_MESSAGE_LENGTH);
    expect(buildTelegramMessage(input)).toContain(nearLimitLead.success);
  });
});

describe("buildTelegramMessage", () => {
  it("builds a Telegram message containing all key inquiry fields", () => {
    const input = inquiryInputSchema.parse(valid);
    const message = buildTelegramMessage(input);

    expect(message).toContain("New Inquiry: The Web3 Wizard Labs");
    expect(message).toContain("Khalid Test");
    expect(message).toContain("founder@example.com");
    expect(message).toContain("What they want to build:");
    expect(message).not.toContain("notificationSent");
  });
});

describe("sendTelegramNotification", () => {
  it("sends the message through the Telegram Bot API and returns true", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ ok: true, result: { message_id: 42 } }), { status: 200 }),
    );

    const input = inquiryInputSchema.parse(valid);
    await expect(sendTelegramNotification(input)).resolves.toBe(true);
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("api.telegram.org"),
      expect.objectContaining({ method: "POST" }),
    );
  });

  it("sends untrusted punctuation as literal text, with no Markdown parsing", async () => {
    const text = "Invoice_01: [literal](https://example.com) *asterisk* `code` <tag> ✅";
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ ok: true, result: { message_id: 42 } }), { status: 200 }),
    );
    const input = inquiryInputSchema.parse({ ...valid, description: text });
    await expect(sendTelegramNotification(input)).resolves.toBe(true);
    const [, request] = fetchMock.mock.calls[0];
    const body = JSON.parse(String(request?.body));
    expect(body.text).toContain(text);
    expect(body.text).toBe(buildTelegramMessage(input));
    expect(body).not.toHaveProperty("parse_mode");
    expect(body.chat_id).toBe("test-chat-id");
  });

  it("does not send or truncate a payload beyond the message limit", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("Unexpected network call"));
    await expect(sendTelegramNotification(oversizedLead)).rejects.toThrow(/too long/);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends a boundary-length message without losing any buyer text", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ ok: true, result: { message_id: 42 } }), { status: 200 }),
    );
    const input = inquiryInputSchema.parse(nearLimitLead);
    await expect(sendTelegramNotification(input)).resolves.toBe(true);
    const [, request] = fetchMock.mock.calls[0];
    const body = JSON.parse(String(request?.body));
    expect(body.text).toHaveLength(MAX_TELEGRAM_MESSAGE_LENGTH);
    expect(body.text).toContain(nearLimitLead.description);
    expect(body.text).toContain(nearLimitLead.success);
  });

  it("rejects an HTTP success response if the Telegram API reports no delivery", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ ok: false }), { status: 200 }),
    );
    await expect(sendTelegramNotification(inquiryInputSchema.parse(valid))).rejects.toThrow("Telegram did not confirm delivery");
  });

  it("rejects malformed response instead of marking an inquiry delivered", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("not JSON", { status: 200 }));
    await expect(sendTelegramNotification(inquiryInputSchema.parse(valid))).rejects.toThrow("Telegram did not confirm delivery");
  });

  it("throws a useful error when Telegram rejects the request", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("Unauthorized", { status: 401 }),
    );

    const input = inquiryInputSchema.parse(valid);
    await expect(sendTelegramNotification(input)).rejects.toThrow("Telegram notification failed (401)");
  });
});
