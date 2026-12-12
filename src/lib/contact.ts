import { z } from "zod";

/** Shape of a contact form message; shared by the form and the server so both check the same rules. */
export const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.email().max(255),
  message: z.string().trim().min(10).max(2000),
  // Hidden field a person leaves empty; bots tend to fill it.
  trap: z.string().max(200).default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
