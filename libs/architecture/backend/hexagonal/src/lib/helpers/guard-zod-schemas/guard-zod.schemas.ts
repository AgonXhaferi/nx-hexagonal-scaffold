import { z } from 'zod';

export class GuardZodSchemas {
  static UUIDSchema = z.string().uuid();
  static emailSchema = z.string().email();

  static strongPasswordSchema = z.string()
    .min(8, { message: 'Password must be at least 8 characters' })
    .max(100, { message: 'Password must be less than 100 characters' })
    .regex(/[A-Z]/, { message: 'Must contain at least one uppercase letter' })
    .regex(/[a-z]/, { message: 'Must contain at least one lowercase letter' })
    .regex(/[0-9]/, { message: 'Must contain at least one number' })
    .regex(/[^A-Za-z0-9]/, { message: 'Must contain at least one special character' })
    .refine(
      (password) => !password.includes(' '),
      { message: 'Password cannot contain spaces' }
    );

  static passwordWithConfirmationSchema = z.object({
    password: GuardZodSchemas.strongPasswordSchema,
    confirmPassword: z.string()
  }).refine(
    (data) => data.password === data.confirmPassword,
    {
      message: 'Passwords don\'t match',
      path: ['confirmPassword'] // This shows the error on confirmPassword field
    }
  );

}
