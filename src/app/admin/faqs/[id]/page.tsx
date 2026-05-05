"use client";
import { useParams } from "next/navigation";
import { AdminEditScreen } from "@/components/admin/entity-screens";
import { faqConfig } from "@/lib/admin/config";
export default function Page() { return <AdminEditScreen config={faqConfig} id={useParams<{ id: string }>().id} />; }
