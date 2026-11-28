import { z } from "zod";

export const contactSchema = z.object({
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().min(1).max(200),
  message: z.string().trim().min(1).max(10000),
  language: z.enum(["en", "es"]),
  website: z.string().max(0),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function contactPayload(input: ContactInput) {
  const { website: _website, ...fields } = input;
  return { ...fields, name: `${input.firstName} ${input.lastName}`, source: "Julie Ibarra Portfolio" };
}