import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ZodError) {
    return res.status(400).json({ message: "Validation error", issues: err.issues });
  }
  const status = Number(err?.statusCode) || 500;
  const message = err?.message || "Internal server error";
  return res.status(status).json({ message });
}