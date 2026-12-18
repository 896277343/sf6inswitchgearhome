"use client";

import React, { createContext, useContext } from "react";

type I18nCtx = {
  locale: string;
  messages: Record<string, string>;
};

const Ctx = createContext<I18nCtx>({ locale: "en", messages: {} });

export function I18nProvider({
  locale,
  messages,
  children,
}: {
  locale: string;
  messages: Record<string, string>;
  children: React.ReactNode;
}) {
  return <Ctx.Provider value={{ locale, messages }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  return useContext(Ctx);
}
