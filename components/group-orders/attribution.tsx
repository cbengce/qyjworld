"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { rememberGroupOrderAttribution } from "@/lib/group-order-source";

export function GroupOrderAttribution() {
  const search = useSearchParams();
  useEffect(() => { rememberGroupOrderAttribution(); }, [search]);
  return null;
}
