"use client";
import { AdminListScreen } from "@/components/admin/entity-screens";
import { faqConfig } from "@/lib/admin/config";
export default function Page() { return <AdminListScreen config={faqConfig} />; }
