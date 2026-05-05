"use client";

import { UseFormRegister, FieldErrors, UseFormSetValue, UseFormWatch } from "react-hook-form";
import { Input } from "@/components/ui/input";

export type Option = { label: string; value: string };
export type FieldConfig = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "number" | "checkbox" | "select" | "multiselect" | "date" | "datetime" | "markdown" | "url";
  placeholder?: string;
  options?: Option[];
  help?: string;
  rows?: number;
};

type FieldProps = {
  field: FieldConfig;
  register: UseFormRegister<Record<string, unknown>>;
  errors: FieldErrors<Record<string, unknown>>;
  setValue: UseFormSetValue<Record<string, unknown>>;
  watch: UseFormWatch<Record<string, unknown>>;
};

export function AdminField({ field, register, errors, setValue, watch }: FieldProps) {
  const error = errors[field.name]?.message?.toString();
  const common = "mt-1";

  return (
    <label className={field.type === "checkbox" ? "flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3" : "block"}>
      {field.type !== "checkbox" && <span className="text-sm font-medium text-slate-700">{field.label}</span>}
      {field.type === "textarea" || field.type === "markdown" ? (
        <textarea
          {...register(field.name)}
          rows={field.rows ?? (field.type === "markdown" ? 12 : 4)}
          placeholder={field.placeholder}
          className={`${common} w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20`}
        />
      ) : field.type === "select" ? (
        <select {...register(field.name)} className={`${common} h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-primary`}>
          <option value="">Select...</option>
          {field.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : field.type === "multiselect" ? (
        <Input
          value={Array.isArray(watch(field.name)) ? (watch(field.name) as string[]).join(", ") : String(watch(field.name) ?? "")}
          onChange={(event) => setValue(field.name, event.target.value.split(",").map((item) => item.trim()).filter(Boolean), { shouldDirty: true })}
          placeholder={field.placeholder ?? "Comma separated values"}
          className="mt-1 h-10"
        />
      ) : field.type === "checkbox" ? (
        <>
          <input type="checkbox" {...register(field.name)} className="size-4 rounded border-slate-300" />
          <span className="text-sm font-medium text-slate-700">{field.label}</span>
        </>
      ) : (
        <Input
          {...register(field.name)}
          type={field.type === "number" ? "number" : field.type === "datetime" ? "datetime-local" : "text"}
          placeholder={field.placeholder}
          className="mt-1 h-10"
        />
      )}
      {field.help && <p className="mt-1 text-xs text-slate-500">{field.help}</p>}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </label>
  );
}
