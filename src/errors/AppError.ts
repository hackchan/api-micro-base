export class AppError extends Error {
  constructor(
    public readonly message: string,
    public readonly statusCode: number = 500,
    public readonly code: string = "INTERNAL_ERROR",
    public details?: any // 👈 ya no readonly para que sea flexible
  ) {
    super(message);

    // Mantener el prototipo correcto para instanceof
    Object.setPrototypeOf(this, new.target.prototype);

    // Capturar stack trace si está disponible
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}
