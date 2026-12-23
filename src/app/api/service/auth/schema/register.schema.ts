import * as z from "zod";

export const RegisterSchema = z.object({
  fullname: z
    .string()
    .min(5, "FullName must be bigger than 5 chars")
    .max(20, "FullName must be smaller than 20 chars"),
  email: z.string().email(),
  password: z
    .string()
    .min(3, "Password must be bigger that 3 chars")
    .max(100, "Password must be smaller that 100 chars"),
  confirm_password: z
    .string()
    .min(3, "Password must be bigger that 3 chars")
    .max(100, "Password must be smaller that 100 chars"),
});

export type RegisterType = z.infer<typeof RegisterSchema>;
