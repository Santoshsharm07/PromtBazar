"use client";
import { AdminListScreen } from "@/components/admin/entity-screens";
import { pageConfig } from "@/lib/admin/config";
export default function Page() { return <AdminListScreen config={pageConfig} />; }
