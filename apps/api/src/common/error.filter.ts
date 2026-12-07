import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  HttpStatus,
} from "@nestjs/common";
import type { Request, Response } from "express";
import type { ErrorCode } from "@pm/contracts";

const statusToCode: Record<number, ErrorCode> = {
  400: "VALIDATION_FAILED",
  401: "AUTH_INVALID_CREDENTIALS",
  403: "FORBIDDEN_ROLE",
  404: "RESOURCE_NOT_FOUND",
  409: "PROJECT_CODE_CONFLICT",
  413: "FILE_TOO_LARGE",
  415: "FILE_TYPE_NOT_ALLOWED",
  429: "AUTH_RATE_LIMITED",
  503: "DATABASE_UNAVAILABLE",
};
@Catch()
export class ErrorFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const response = http.getResponse<Response>();
    const request = http.getRequest<Request & { correlationId?: string }>();
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;
    const message =
      status >= 500
        ? "Une erreur interne est survenue."
        : exception instanceof HttpException
          ? exception.message
          : "Une erreur interne est survenue.";
    response.status(status).json({
      error: {
        code: statusToCode[status] ?? "INTERNAL_ERROR",
        message,
        details: [],
        correlationId: request.correlationId ?? "unknown",
      },
    });
  }
}
