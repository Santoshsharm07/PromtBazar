"use client";
import { useParams } from "next/navigation";
import { PromptScreens } from "@/components/admin/entity-screens";
export default function Page() {
  return <PromptScreens mode="edit" id={useParams<{ id: string }>().id} />;
}
