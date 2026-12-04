import { z } from "zod";

export const createCategorySchema = z.object({
    name: z.string().trim().min(2).max(100),

    slug: z.string()
        .trim()
        .min(2)
        .max(100)
        .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),

    description: z.string().max(1000).optional(),

    imageUrl: z.string().url().optional(),

    isActive: z.boolean().default(true),

    sortOrder: z.number().int().min(0).default(0)
}).strict();

export const updateCategorySchema =
    createCategorySchema.partial();

export type CreateCategoryInput = z.infer<
    typeof createCategorySchema
>;

export type UpdateCategoryInput = z.infer<
    typeof updateCategorySchema
>;