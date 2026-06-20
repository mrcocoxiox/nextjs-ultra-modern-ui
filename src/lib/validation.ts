import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name must be at most 80 characters"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must be at most 2000 characters"),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const taskCreateSchema = z.object({
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().max(500).optional(),
  priority: z.enum(["low", "medium", "high", "urgent"]).default("medium"),
  project: z.string().trim().min(1),
  dueDate: z.string().trim().min(1),
});

export type TaskCreateInput = z.infer<typeof taskCreateSchema>;
