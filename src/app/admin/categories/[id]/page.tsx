"use client";
import { useParams } from "next/navigation";
import { AdminEditScreen } from "@/components/admin/entity-screens";
import { categoryConfig } from "@/lib/admin/config";
export default function Page() {
  const { id } = useParams<{ id: string }>();
  return <AdminEditScreen config={categoryConfig} id={id} />;
}
