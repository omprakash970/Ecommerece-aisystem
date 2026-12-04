import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
    NODE_ENV: z
        .enum(["development", "production", "test"])
        .default("development"),

    PORT: z.coerce.number()
        .int()
        .min(1)
        .max(65535)
        .default(5000),

    FRONTEND_URL: z.string().url(),

    ADMIN_URL: z.string().url(),

    DATABASE_URL: z.string().min(1),

    DIRECT_URL: z.string().min(1),
    
    CLERK_PUBLISHABLE_KEY: z.string().min(1),
    
    CLERK_SECRET_KEY: z.string().min(1),

});

const result = envSchema.safeParse(process.env);

if (!result.success) {
    console.error(
        "Invalid environment variables:",
        result.error.issues
    );

    process.exit(1);
}

export const env = result.data;