"use client";
import { useParams } from "next/navigation";
import { AdminEditScreen } from "@/components/admin/entity-screens";
import { couponConfig } from "@/lib/admin/config";
export default function Page() { return <AdminEditScreen config={couponConfig} id={useParams<{ id: string }>().id} />; }
