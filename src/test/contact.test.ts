import { describe, expect, it, vi } from "vitest";
import { contactSchema, contactPayload } from "@/lib/contact";
import { forwardContact } from "@/lib/contact.server";

const input = { firstName: "Julie", lastName: "Ibarra", email: "test@example.com", subject: "Portfolio test", message: "Test message", language: "es" as const, website: "" };

describe("Make contact delivery", () => {
  it("forwards the visitor fields to Make without storing them", async () => {
    const send = vi.fn<typeof fetch>().mockResolvedValue(new Response("Accepted", { status: 200 }));
    expect(await forwardContact(input, "https://hook.us1.make.com/test-only", send)).toEqual({ success: true });
    expect(send).toHaveBeenCalledOnce();
    const options = send.mock.calls[0]?.[1];
    const payload = JSON.parse(String(options?.body));
    expect(payload).toMatchObject({ ...contactPayload(input), name: "Julie Ibarra", email: "test@example.com", message: "Test message" });
    expect(payload).not.toHaveProperty("website");
    expect(options?.method).toBe("POST");
  });
  it("does not claim success when Make rejects the message", async () => {
    const send = vi.fn<typeof fetch>().mockResolvedValue(new Response("Unavailable", { status: 503 }));
    expect(await forwardContact(input, "https://hook.us1.make.com/test-only", send)).toEqual({ success: false });
  });
  it("handles network failures without exposing webhook details", async () => {
    const send = vi.fn<typeof fetch>().mockRejectedValue(new Error("Private destination"));
    expect(await forwardContact(input, "https://hook.us1.make.com/test-only", send)).toEqual({ success: false });
  });
  it("rejects invalid emails, empty messages and spam trap entries", () => {
    expect(contactSchema.safeParse({ ...input, email: "invalid" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...input, message: " " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...input, website: "spam" }).success).toBe(false);
  });
});