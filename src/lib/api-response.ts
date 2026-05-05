import { ZodError } from "zod";

export type ApiErrorCode =
  | "BAD_REQUEST"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "VALIDATION_ERROR"
  | "SERVER_ERROR";

export function ok<T>(data: T, init?: ResponseInit) {
  return Response.json({ data, error: null }, init);
}

export function created<T>(data: T) {
  return ok(data, { status: 201 });
}

export function noContent() {
  return new Response(null, { status: 204 });
}

export function fail(status: number, code: ApiErrorCode, message: string, details?: unknown) {
  return Response.json(
    {
      data: null,
      error: { code, message, details },
    },
    { status },
  );
}

export function validationError(error: ZodError) {
  return fail(422, "VALIDATION_ERROR", "Invalid request payload.", error.flatten());
}

export function handleError(error: unknown) {
  if (error instanceof ZodError) return validationError(error);
  if (error instanceof ApiRouteError) return fail(error.status, error.code, error.message, error.details);
  console.error(error);
  return fail(500, "SERVER_ERROR", "Something went wrong.");
}

export class ApiRouteError extends Error {
  constructor(
    public status: number,
    public code: ApiErrorCode,
    message: string,
    public details?: unknown,
  ) {
    super(message);
  }
}
