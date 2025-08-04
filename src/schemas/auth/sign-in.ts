import z from "zod";
import {userSchema} from "@/schemas/users.type";

export const signInSchema = userSchema.pick({
    username: true,
    password: true
});

export type SignInType = z.infer<typeof signInSchema>;