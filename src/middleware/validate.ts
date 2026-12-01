import { NextFunction, Request, Response } from "express";
import { ZodType } from "zod";

import { AppError } from "../utils/AppError";

export function validate(schema: ZodType): (req: Request, res: Response, next: NextFunction) => void {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const message = result.error.issues[0]?.message ?? "Invalid request data";
      next(AppError.badRequest(message, "VALIDATION_ERROR"));
      return;
    }

    req.body = result.data;
    next();
  };
}
