import { z } from "zod";
import { validatePasswordComplexity } from "../Helpers/LoginHelper";

export const UserLoginSchema = z.object({
  email: z.string().email("Invaild email address"),
  password: z.string().min(8, "Password must be 8 Characters long"),
  remember_me: z.boolean(),
});

export type UserLoginFormType = z.infer<typeof UserLoginSchema>;

export const CreateUserSchema = z
  .object({
    user_name: z.string().min(2, "Username must be at least 2 Characters"),
    email: z.string().email("Invaild email address"),
    password: z.string().min(8, "Password must be 8 Characters long"),
    confirm_password: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirm_password) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["confirm_password"],
      });
    }

    if (data.password !== data.confirm_password) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["confirm_password"],
      });
    }

    const complexityErrors = validatePasswordComplexity(data.password);
    if (complexityErrors.length > 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["password"],
      });
    }
  });

export type CreateUserFormType = z.infer<typeof CreateUserSchema>;
