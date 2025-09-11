import { Response } from "express";
export function successResponse(
  res: Response,
  data: any,
  message = "Operación exitosa",
  statusCode = 200
) {
  return res.status(statusCode).json({
    status: "success",
    message,
    data,
  });
}
