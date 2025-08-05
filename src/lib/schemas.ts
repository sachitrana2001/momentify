import { z } from "zod";

export const EventSchema = z.object({
  id: z.string(),
  title: z.string(),
  start: z.string(), // ISO string
  end: z.string(),
  location: z.string().optional(),
  description: z.string().optional(),
  source: z.string().optional(),
});

export type Event = z.infer<typeof EventSchema>;