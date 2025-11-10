import dotenv from 'dotenv';
import path from 'path';
import { z } from 'zod';

dotenv.config({
    path: path.join(process.cwd(), '.env')
});

const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.coerce.number().default(3030),
    DATABASE_URL: z.string().url(),
    JWT_SECRET: z.string().min(1, "JWT secret is required!"),
    CLOUDINARY_CLOUD_NAME: z.string().min(1),
    CLOUDINARY_API_KEY: z.string().min(1),
    CLOUDINARY_API_SECRET: z.string().min(1),

});

const parsedEnv = envSchema.safeParse(process.env);
if (!parsedEnv.success) {
    console.error("Invalid environment variable: ", parsedEnv.error.flatten().fieldErrors);
    throw new Error("Invalid environment variables.");

};

const config = parsedEnv.data;
export default config;