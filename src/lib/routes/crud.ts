import { z } from "zod";
import { ApiRouteError, created, handleError, noContent, ok } from "@/lib/api-response";
import { requireAdmin, requireEditorOrAdmin } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { sanitizeContent } from "@/lib/sanitize";

type WriteRole = "admin" | "editor";
type AdminActor = { id?: string | null; email?: string | null; role: string };
type QueryResult = { data: unknown[] | null; error: unknown; count?: number | null };
type QueryBuilder = {
  select: (...args: unknown[]) => QueryBuilder;
  range: (from: number, to: number) => QueryBuilder;
  eq: (column: string, value: unknown) => QueryBuilder;
  order: (column: string, options?: Record<string, unknown>) => QueryBuilder;
  then: Promise<QueryResult>["then"];
};

type CrudOptions<T extends z.ZodTypeAny> = {
  table: string;
  schema: T;
  writeRole?: WriteRole;
  select?: string;
  orderBy?: string;
  sanitizeFields?: string[];
  extraInsert?: (actor: AdminActor) => Promise<Record<string, unknown>>;
};

async function requireRole(role: WriteRole) {
  return role === "admin" ? requireAdmin() : requireEditorOrAdmin();
}

async function readJson(request: Request) {
  try {
    return await request.json();
  } catch {
    throw new ApiRouteError(400, "BAD_REQUEST", "Expected a JSON request body.");
  }
}

function cleanPayload(payload: Record<string, unknown>, fields: string[] = []) {
  const next = { ...payload };
  for (const field of fields) {
    if (typeof next[field] === "string") {
      next[field] = sanitizeContent(next[field]);
    }
  }
  return next;
}

export function collectionHandlers<T extends z.ZodTypeAny>(options: CrudOptions<T>) {
  const writeRole = options.writeRole ?? "editor";

  return {
    async GET(request: Request) {
      try {
        await requireRole(writeRole);
        const url = new URL(request.url);
        const limit = Math.min(Number(url.searchParams.get("limit") ?? 50), 200);
        const offset = Number(url.searchParams.get("offset") ?? 0);
        const supabase = createServiceRoleClient();
        let query = supabase
          .from(options.table)
          .select(options.select ?? "*", { count: "exact" })
          .range(offset, offset + limit - 1);
        if (options.orderBy) query = query.order(options.orderBy, { ascending: true });
        const { data, error, count } = await query;
        if (error) throw error;
        return ok({ items: data ?? [], count });
      } catch (error) {
        return handleError(error);
      }
    },

    async POST(request: Request) {
      try {
        const actor = await requireRole(writeRole);
        const parsed = options.schema.parse(await readJson(request)) as Record<string, unknown>;
        const extra = options.extraInsert ? await options.extraInsert(actor) : {};
        const payload = cleanPayload({ ...parsed, ...extra }, options.sanitizeFields);
        const supabase = createServiceRoleClient();
        const { data, error } = await supabase.from(options.table).insert(payload).select(options.select ?? "*").single();
        if (error) throw error;
        const row = data as unknown as Record<string, unknown>;
        await supabase.from("audit_logs").insert({
          actor_id: actor.id,
          action: "create",
          entity_type: options.table,
          entity_id: row.id,
          new_value: data,
        });
        return created(data);
      } catch (error) {
        return handleError(error);
      }
    },
  };
}

export function itemHandlers<T extends z.ZodObject<z.ZodRawShape>>(options: CrudOptions<T>) {
  const writeRole = options.writeRole ?? "editor";

  return {
    async GET(_request: Request, context: { params: Promise<{ id: string }> }) {
      try {
        await requireRole(writeRole);
        const { id } = await context.params;
        const supabase = createServiceRoleClient();
        const { data, error } = await supabase.from(options.table).select(options.select ?? "*").eq("id", id).single();
        if (error || !data) throw new ApiRouteError(404, "NOT_FOUND", "Record not found.");
        return ok(data);
      } catch (error) {
        return handleError(error);
      }
    },

    async PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
      try {
        const actor = await requireRole(writeRole);
        const { id } = await context.params;
        const parsed = options.schema.partial().parse(await readJson(request)) as Record<string, unknown>;
        const payload = cleanPayload(parsed, options.sanitizeFields);
        const supabase = createServiceRoleClient();
        const { data: oldValue } = await supabase.from(options.table).select("*").eq("id", id).single();
        const { data, error } = await supabase.from(options.table).update(payload).eq("id", id).select(options.select ?? "*").single();
        if (error || !data) throw new ApiRouteError(404, "NOT_FOUND", "Record not found.");
        await supabase.from("audit_logs").insert({
          actor_id: actor.id,
          action: "update",
          entity_type: options.table,
          entity_id: id,
          old_value: oldValue,
          new_value: data,
        });
        return ok(data);
      } catch (error) {
        return handleError(error);
      }
    },

    async DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
      try {
        const actor = await requireRole(writeRole);
        const { id } = await context.params;
        const supabase = createServiceRoleClient();
        const { data: oldValue } = await supabase.from(options.table).select("*").eq("id", id).single();
        const { error } = await supabase.from(options.table).delete().eq("id", id);
        if (error) throw error;
        await supabase.from("audit_logs").insert({
          actor_id: actor.id,
          action: "delete",
          entity_type: options.table,
          entity_id: id,
          old_value: oldValue,
        });
        return noContent();
      } catch (error) {
        return handleError(error);
      }
    },
  };
}

export async function publicList(table: string, request: Request, configure?: (query: QueryBuilder, url: URL) => QueryBuilder) {
  const url = new URL(request.url);
  const limit = Math.min(Number(url.searchParams.get("limit") ?? 50), 100);
  const offset = Number(url.searchParams.get("offset") ?? 0);
  const supabase = createServiceRoleClient();
  let query = supabase.from(table).select("*", { count: "exact" }).range(offset, offset + limit - 1) as unknown as QueryBuilder;
  if (configure) query = configure(query, url);
  const { data, error, count } = await query;
  if (error) throw error;
  return { items: data ?? [], count };
}
