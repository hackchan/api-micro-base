import { z } from "zod";

export const emailSchema = z
  .email({ message: "El formato del correo electrónico es inválido." })
  .max(100, {
    message: "El correo electrónico no debe exceder los 100 caracteres.",
  })
  .transform((val) => val.trim().toLowerCase());
