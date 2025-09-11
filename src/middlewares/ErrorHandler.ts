import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { QueryFailedError } from "typeorm";
import { ValidationError } from "@errors/ValidationError";
import { AppError } from "@errors/AppError";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err); // 👈 Opcional: loguear error completo para debug

  // Estructura base de respuesta
  const errorResponse: {
    success: false;
    message: string;
    code?: string | number;
    details?: any;
    stack?: string;
  } = {
    success: false,
    message: "Error interno en el servidor",
  };

  // ⚡ Caso Zod (errores de validación)
  if (err instanceof ZodError) {
    errorResponse.message = "Error de validación";
    errorResponse.code = "VALIDATION_ERROR";
    errorResponse.details = err.issues.map((e: any) => ({
      path: e.path.join("."),
      message: e.message,
      code: e.code,
    }));
    return res.status(400).json(errorResponse);
  }

  // ⚡ Errores custom de ValidationError
  if (err instanceof ValidationError) {
    errorResponse.message = err.message;
    errorResponse.code = err.code;
    errorResponse.details = err.details;
    return res.status(err.statusCode || 400).json(errorResponse);
  }

  // ⚡ Caso QueryFailedError (TypeORM)
  if (err instanceof QueryFailedError) {
    const dbError: any = err; // lo casteamos porque TypeORM no tipa todo
    return res.status(400).json({
      success: false,
      message: dbError.driverError?.message || "Error en la base de datos",
      code: dbError.code || "DB_ERROR",
      details: {
        query: dbError.query,
        parameters: dbError.parameters,
        number: dbError.driverError?.number,
        lineNumber: dbError.driverError?.lineNumber,
        state: dbError.driverError?.state,
        class: dbError.driverError?.class,
        serverName: dbError.driverError?.serverName,
        procName: dbError.driverError?.procName,
      },
    });
  }

  // ⚡ Errores genéricos tipo AppError
  if (err instanceof AppError || err.name === "AppError") {
    errorResponse.message = err.message;
    errorResponse.code = err.code || "APP_ERROR";
    errorResponse.details = err.details || null;
    return res.status(err.statusCode || 400).json(errorResponse);
  }

  // ⚡ Otros errores desconocidos
  errorResponse.message = err.message || "Error desconocido";
  errorResponse.code = err.code || "INTERNAL_ERROR";
  errorResponse.details = err.details || null;

  // Agregar stack solo en dev
  if (process.env.NODE_ENV !== "production") {
    errorResponse.stack = err.stack;
  }

  return res.status(500).json(errorResponse);
};

// import { Request, Response, NextFunction } from "express";
// import { AppError } from "@errors/AppError";

// export function errorHandler(
//   err: unknown,
//   req: Request,
//   res: Response,
//   _next: NextFunction
// ) {
//   if (err instanceof AppError) {
//     return res.status(err.statusCode).json({
//       success: false,
//       message: err.message,
//       code: err.code,
//       details: err.details,
//     });
//   }

//   console.error("Unexpected error:", err);
//   return res.status(500).json({
//     success: false,
//     message: "Internal Server Error",
//     code: "INTERNAL_ERROR",
//   });
// }
