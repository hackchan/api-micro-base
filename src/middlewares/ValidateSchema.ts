import { Request, Response, NextFunction } from "express";
import { z, ZodError } from "zod";
import { ValidationError } from "@errors/ValidationError";

type RequestPart = "body" | "query" | "params" | "cookies" | "headers";

export const validateSchema =
  (schema: z.ZodType<any>, requestPart: RequestPart = "body") =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await schema.parseAsync(req[requestPart]);
      req[requestPart] = result;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return next(
          new ValidationError(error, process.env.NODE_ENV !== "production")
        );
      }
      next(error);
    }
  };
