import { NextRequest, NextResponse } from "next/server";

// ============================================================
// ERROR HANDLING
// ============================================================

export class AppError extends Error {
  statusCode: number;
  code: string;

  constructor(message: string, statusCode: number = 500, code: string = "INTERNAL_ERROR") {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

export function handleError(error: unknown): NextResponse {
  if (error instanceof AppError) {
    return NextResponse.json(
      { error: error.message, code: error.code },
      { status: error.statusCode }
    );
  }

  if (error instanceof Error) {
    console.error("Unhandled error:", error.message);
    return NextResponse.json(
      { error: "Internal server error", code: "INTERNAL_ERROR" },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { error: "Unknown error", code: "UNKNOWN" },
    { status: 500 }
  );
}

// ============================================================
// RATE LIMITING
// ============================================================

const rateLimitMap: Map<string, { count: number; resetAt: number }> = new Map();

export function rateLimit(
  identifier: string,
  maxRequests: number = 60,
  windowMs: number = 60000
): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const entry = rateLimitMap.get(identifier);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(identifier, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: maxRequests - 1, resetAt: now + windowMs };
  }

  entry.count++;
  if (entry.count > maxRequests) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  }

  return { allowed: true, remaining: maxRequests - entry.count, resetAt: entry.resetAt };
}

export function withRateLimit(request: NextRequest): NextResponse | null {
  const ip = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown";
  const { allowed, remaining, resetAt } = rateLimit(ip);

  if (!allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded", code: "RATE_LIMITED", retry_after: Math.ceil((resetAt - Date.now()) / 1000) },
      {
        status: 429,
        headers: {
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": String(resetAt),
          "Retry-After": String(Math.ceil((resetAt - Date.now()) / 1000)),
        },
      }
    );
  }

  return null;
}

// ============================================================
// REQUEST VALIDATION
// ============================================================

export function validateRequired(body: Record<string, unknown>, fields: string[]): void {
  const missing = fields.filter((f) => body[f] === undefined || body[f] === null || body[f] === "");
  if (missing.length > 0) {
    throw new AppError(`Missing required fields: ${missing.join(", ")}`, 400, "VALIDATION_ERROR");
  }
}

export function validateType(value: unknown, type: string, fieldName: string): void {
  if (type === "string" && typeof value !== "string") {
    throw new AppError(`${fieldName} must be a string`, 400, "VALIDATION_ERROR");
  }
  if (type === "number" && typeof value !== "number") {
    throw new AppError(`${fieldName} must be a number`, 400, "VALIDATION_ERROR");
  }
  if (type === "array" && !Array.isArray(value)) {
    throw new AppError(`${fieldName} must be an array`, 400, "VALIDATION_ERROR");
  }
  if (type === "object" && (typeof value !== "object" || Array.isArray(value))) {
    throw new AppError(`${fieldName} must be an object`, 400, "VALIDATION_ERROR");
  }
}

export function validateEnum(value: unknown, allowed: string[], fieldName: string): void {
  if (!allowed.includes(value as string)) {
    throw new AppError(`${fieldName} must be one of: ${allowed.join(", ")}`, 400, "VALIDATION_ERROR");
  }
}

export function validateJenjang(jenjang: unknown): void {
  validateEnum(jenjang, ["TK", "SD", "SMP", "SMA", "SMK"], "jenjang");
}

export function validateAction(body: Record<string, unknown>, allowedActions: string[]): void {
  validateRequired(body, ["action"]);
  validateEnum(body.action, allowedActions, "action");
}

// ============================================================
// RESPONSE HELPERS
// ============================================================

export function successResponse<T>(data: T, meta?: Record<string, unknown>): NextResponse {
  return NextResponse.json({
    success: true,
    data,
    meta: {
      timestamp: new Date().toISOString(),
      ...meta,
    },
  });
}

export function paginatedResponse<T>(
  items: T[],
  page: number,
  limit: number,
  total: number
): NextResponse {
  return NextResponse.json({
    success: true,
    data: items,
    pagination: {
      page,
      limit,
      total,
      total_pages: Math.ceil(total / limit),
      has_next: page * limit < total,
      has_prev: page > 1,
    },
  });
}

// ============================================================
// LOGGING
// ============================================================

interface LogEntry {
  level: "info" | "warn" | "error";
  message: string;
  timestamp: string;
  context?: Record<string, unknown>;
}

const logs: LogEntry[] = [];
const MAX_LOGS = 10000;

export function log(level: LogEntry["level"], message: string, context?: Record<string, unknown>): void {
  const entry: LogEntry = { level, message, timestamp: new Date().toISOString(), context };
  logs.push(entry);
  if (logs.length > MAX_LOGS) logs.shift();

  if (level === "error") {
    console.error(`[${entry.timestamp}] ERROR: ${message}`, context || "");
  }
}

export function getRecentLogs(count: number = 100, level?: LogEntry["level"]): LogEntry[] {
  let filtered = logs;
  if (level) filtered = filtered.filter((l) => l.level === level);
  return filtered.slice(-count);
}

// ============================================================
// API WRAPPER (combines all middleware)
// ============================================================

export async function apiHandler(
  request: NextRequest,
  handler: (body: Record<string, unknown>) => Promise<NextResponse>,
  options?: { requireAction?: boolean; allowedActions?: string[] }
): Promise<NextResponse> {
  try {
    // Rate limit
    const rateLimitResponse = withRateLimit(request);
    if (rateLimitResponse) return rateLimitResponse;

    // Parse body
    const body = await request.json();

    // Validate action if required
    if (options?.requireAction && options?.allowedActions) {
      validateAction(body, options.allowedActions);
    }

    // Log request
    log("info", `API request: ${body.action || "unknown"}`, { path: request.nextUrl.pathname });

    // Execute handler
    return await handler(body);
  } catch (error) {
    log("error", `API error: ${error instanceof Error ? error.message : "Unknown"}`, {
      path: request.nextUrl.pathname,
    });
    return handleError(error);
  }
}
