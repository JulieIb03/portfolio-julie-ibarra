import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact";
import { forwardContact } from "./contact.server";

export const sendContact = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const webhook = process.env["MAKE_CONTACT_WEBHOOK_URL"];
    if (!webhook) return { success: false };
    return forwardContact(data, webhook);
  });