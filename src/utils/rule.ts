import * as z from "zod";

const authBaseSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const loginSchema = authBaseSchema;

export const signUpSchema = authBaseSchema.extend({
  username: z.string().min(3, "Username must be at least 3 characters"),
  fullname: z.string().min(1, "Full name is required"),
});

export type LoginData = z.infer<typeof loginSchema>;
export type SignUpData = z.infer<typeof signUpSchema>;
