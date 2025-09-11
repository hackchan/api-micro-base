import { z } from "zod";
import { uuidSchema } from "../shared/uuid.schema";

export const createPermissionSchema = z.object({
  name: z.string().min(2).max(50),
  description: z.string().max(255).optional(),
  category: z.string().max(50).optional(),
});

export const updatePermissionSchema = z.object({
  name: z.string().min(2).max(50).optional(),
  description: z.string().max(255).optional().nullable(),
  category: z.string().max(50).optional().nullable(),
});

export const permissionIdParamSchema = z.object({
  id: uuidSchema,
});
