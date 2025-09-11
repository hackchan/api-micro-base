import { z } from "zod";

// Versión óptima (requiere Zod v3.22+)
export const uuidSchema = z.uuid({
  message: "ID debe ser un UUID válido",
});
