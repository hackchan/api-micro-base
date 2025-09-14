import { z } from "zod";
import { passwordSchema } from "../shared/password.schema";
import { uuidSchema } from "../shared/uuid.schema";
import { emailSchema } from "../shared/email.schema";
export const createUserSchema = z.object({
  username: z.string().min(3).max(50),
  email: emailSchema,
  password: passwordSchema,
  firstName: z.string().min(2).max(50),
  lastName: z.string().min(2).max(50),
  roles: z.array(uuidSchema).optional(),
});

export const updateUserSchema = z.object({
  email: emailSchema.optional(),
  password: passwordSchema.optional(),
  firstName: z.string().min(2).max(50).optional(),
  lastName: z.string().min(2).max(50).optional(),
  isActive: z.boolean().optional(),
  isLocked: z.boolean().optional(),
  roles: z.array(uuidSchema).optional(),
});

export const userResponseSchema = z.object({
  id: uuidSchema,
  username: z.string(),
  email: emailSchema,
  fullName: z.string(),
  roles: z.array(z.string()),
  isActive: z.boolean(),
  lastLoginAt: z.coerce.date().optional(),
});

export const addRolesSchema = z.object({
  roleIds: z.array(uuidSchema).min(1, "Debe especificar al menos un rol"),
});

export const userIdParamSchema = z.object({
  id: uuidSchema, // ✅ aquí sí funciona correctamente
});

export type CreateUserSchema = z.infer<typeof createUserSchema>;
export type UpdateUserSchema = z.infer<typeof updateUserSchema>;
export type UserResponseSchema = z.infer<typeof userResponseSchema>;
