import z from "zod";
import {userSchema} from "@/schemas/users.type";

export const signUpSchema = userSchema.pick({
    username: true,
    password: true,
}).extend({
    confirm_password: z
        .string()
        .min(1, { message: "Retype your password"})
}).refine(data => {
    return data.password === data.confirm_password
}, {
    path: ["password"],
    message: "Password doesn't match."
})

export type SignUpType = z.infer<typeof signUpSchema>;