import * as z from "zod";

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z
    .string()
    .min(3, "Password must be bigger that 3 chars")
    .max(100, "Password must be smaller that 100 chars"),
});

export type LoginType = z.infer<typeof LoginSchema>;
