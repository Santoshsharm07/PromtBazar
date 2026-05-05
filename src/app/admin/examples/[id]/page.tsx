"use client";
import { useParams } from "next/navigation";
import { ExampleEditScreen } from "@/components/admin/entity-screens";
export default function Page() { return <ExampleEditScreen id={useParams<{ id: string }>().id} />; }
