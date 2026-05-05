"use client";
import { useParams } from "next/navigation";
import { PromptPackScreens } from "@/components/admin/entity-screens";
export default function Page() {
  return <PromptPackScreens mode="edit" id={useParams<{ id: string }>().id} />;
}
