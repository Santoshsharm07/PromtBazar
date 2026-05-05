"use client";
import { useParams } from "next/navigation";
import { AdminEditScreen } from "@/components/admin/entity-screens";
import { pageConfig } from "@/lib/admin/config";
export default function Page() { return <AdminEditScreen config={pageConfig} id={useParams<{ id: string }>().id} />; }
