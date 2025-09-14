import { z } from "zod";
import { uuidSchema } from "../shared/uuid.schema";

export const roleAndPermissionParamsSchema = z.object({
  id: uuidSchema,
  permissionId: uuidSchema,
});

export const permissionIdParamSchema = z.object({
  permissionId: uuidSchema, // Valida que permissionId sea un UUID válido
});

// Esquema para el parámetro roleId en rutas
export const roleIdParamSchema = z.object({
  id: uuidSchema, // Valida que id sea un UUID válido
});
export const createRoleSchema = z.object({
  name: z.string().min(3, "El nombre del rol debe tener al menos 3 caracteres"),
  description: z.string().optional(),
});

export const updateRoleSchema = z.object({
  name: z
    .string()
    .min(3, "El nombre del rol debe tener al menos 3 caracteres")
    .optional(),
  description: z.string().optional().nullable(),
  permissions: z.array(uuidSchema).optional(), // IDs de permisos
});

export const rolIdParamSchema = z.object({
  id: uuidSchema, // ✅ aquí sí funciona correctamente
});
