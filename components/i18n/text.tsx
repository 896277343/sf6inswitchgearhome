"use client";

import { useI18n } from "./provider";

export function T({ id, fallback = "" }: { id: string; fallback?: string }) {
  const { messages } = useI18n();
  return <>{messages[id] ?? fallback}</>;
}
