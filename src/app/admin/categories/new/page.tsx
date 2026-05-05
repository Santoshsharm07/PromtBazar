"use client";
import { AdminCreateScreen } from "@/components/admin/entity-screens";
import { categoryConfig } from "@/lib/admin/config";
export default function Page() { return <AdminCreateScreen config={categoryConfig} />; }
