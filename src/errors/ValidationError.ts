import { ZodError, ZodIssue } from "zod";
import { AppError } from "./AppError";

// Mapas de traducción de errores de Zod
const ZOD_MESSAGES_ES: Record<string, (issue: ZodIssue) => string> = {
  invalid_type: (issue) =>
    `Tipo inválido: se esperaba ${"expected" in issue ? issue.expected : "desconocido"}, se recibió ${
      "received" in issue ? issue.received : "desconocido"
    }`,
  too_small: (issue) => `El valor es demasiado pequeño`,
  too_big: (issue) => `El valor es demasiado grande`,
  invalid_string: (issue) => `Cadena inválida`,
  required: (issue) => `Campo obligatorio`,
  invalid_union: (issue) => `Valor no coincide con ningún tipo permitido`,
  custom: (issue) => issue.message || "Error de validación personalizado",
  unrecognized_keys: (issue) =>
    `Llaves no reconocidas: ${"keys" in issue ? issue.keys.join(", ") : ""}`,
};

export class ValidationError extends AppError {
  constructor(zodError: ZodError, includeStack: boolean = false) {
    const details = zodError.issues.map((issue) => ({
      field: issue.path.join("."),
      message:
        ZOD_MESSAGES_ES[issue.code]?.(issue) ||
        issue.message ||
        "Error de validación desconocido",
      code: issue.code,
    }));

    super("Error de validación", 400, "VALIDATION_ERROR", details);

    if (includeStack) {
      this.stack = zodError.stack;
    }
  }
}
