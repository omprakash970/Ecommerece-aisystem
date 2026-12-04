import { z } from "zod";

export const createBusinessSchema = z.object({
    name: z.string().trim().min(2).max(100),

    slug: z.string()
        .trim()
        .min(3)
        .max(50)
        .regex(
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
            "Invalid business slug"
        ),

    description: z.string().max(1000).optional(),

    email: z.string().email().optional(),

    phone: z.string().max(20).optional()
});

export type CreateBusinessInput = z.infer<typeof createBusinessSchema>;