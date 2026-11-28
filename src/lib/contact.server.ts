import { contactPayload, type ContactInput } from "./contact";

export async function forwardContact(input: ContactInput, webhook: string, send: typeof fetch = fetch) {
  const destination = new URL(webhook);
  if (destination.protocol !== "https:" || !/^hook\.[a-z0-9]+\.make\.com$/.test(destination.hostname)) {
    return { success: false as const };
  }
  try {
    const response = await send(destination, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...contactPayload(input), submittedAt: new Date().toISOString() }),
      redirect: "manual",
      signal: AbortSignal.timeout(15000),
    });
    return { success: response.ok };
  } catch {
    return { success: false as const };
  }
}