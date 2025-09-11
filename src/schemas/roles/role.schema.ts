import { z } from "zod";
import { uuidSchema } from "../shared/uuid.schema";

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
