import z from "zod";

export const signUpSchema = z.object({
  name: z.string().min(3).max(30),
  email: z.email().min(6).max(30),
  password: z.string().min(8).max(30),
});
