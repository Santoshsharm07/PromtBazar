"use client";
import { useParams } from "next/navigation";
import { AdminEditScreen } from "@/components/admin/entity-screens";
import { blogConfig } from "@/lib/admin/config";
export default function Page() { return <AdminEditScreen config={blogConfig} id={useParams<{ id: string }>().id} />; }
