"use client";
import { useParams } from "next/navigation";
import { AdminEditScreen } from "@/components/admin/entity-screens";
import { testimonialConfig } from "@/lib/admin/config";
export default function Page() { return <AdminEditScreen config={testimonialConfig} id={useParams<{ id: string }>().id} />; }
