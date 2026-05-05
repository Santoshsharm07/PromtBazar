"use client";
import { AdminListScreen } from "@/components/admin/entity-screens";
import { couponConfig } from "@/lib/admin/config";
export default function Page() { return <AdminListScreen config={couponConfig} />; }
