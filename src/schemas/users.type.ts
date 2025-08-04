
import z from "zod";

export const userSchema = z.object({
    _id: z.string(),
    username: z
        .string()
        .min(3, { message: "Name is required"}),
    password: z
        .string()
        .min(10, { message: "Password must be 10 or more characters"}),
    xp: z
        .number()
        .default(0),
    created_at: z
        .string()
        .optional(),
    updated_at: z
        .string()
        .optional()
});

export type UserType = z.infer<typeof userSchema>;