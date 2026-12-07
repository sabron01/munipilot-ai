import { randomUUID } from "node:crypto";
import type { NextFunction, Request, Response } from "express";

export function correlationMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const candidate = req.header("x-correlation-id");
  const id =
    candidate && /^[a-zA-Z0-9._-]{1,80}$/.test(candidate)
      ? candidate
      : randomUUID();
  (req as Request & { correlationId?: string }).correlationId = id;
  res.setHeader("X-Correlation-ID", id);
  next();
}
