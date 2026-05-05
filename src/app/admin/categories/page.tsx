"use client";
import { AdminListScreen } from "@/components/admin/entity-screens";
import { categoryConfig } from "@/lib/admin/config";
export default function Page() { return <AdminListScreen config={categoryConfig} />; }
