import { z } from "zod";

export const contactTopics = ["recruiting", "partnership", "other"] as const;

export const contactSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email().max(120),
  topic: z.enum(contactTopics),
  message: z.string().min(10).max(4000),
});

export type ContactInput = z.infer<typeof contactSchema>;
