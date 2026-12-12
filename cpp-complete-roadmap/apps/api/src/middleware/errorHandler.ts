import type { NextFunction, Request, Response } from "express";
import type { Logger } from "../utils/logger.js";

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({
    error: {
      code: "NOT_FOUND",
      message: "The requested endpoint does not exist.",
    },
  });
}

export function createErrorHandler(logger: Logger, isProduction: boolean) {
  return (err: unknown, req: Request, res: Response, _next: NextFunction): void => {
    const message = err instanceof Error ? err.message : "Unexpected internal server error.";
    logger.error("Unhandled API error", {
      method: req.method,
      path: req.path,
      error: message,
    });

    res.status(500).json({
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: isProduction ? "An internal server error occurred." : message,
      },
    });
  };
}
