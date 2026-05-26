import { createContext, useContext, type ReactNode } from "react";
import { useGetSiteContent, getGetSiteContentQueryKey } from "@workspace/api-client-react";
import { siteConfig as defaultSiteConfig } from "./site";

type SiteConfig = typeof defaultSiteConfig;

const SiteContentContext = createContext<SiteConfig>(defaultSiteConfig);

export function useSiteContent(): SiteConfig {
  return useContext(SiteContentContext);
}

function deepMerge<T>(base: T, override: unknown): T {
  if (
    override == null ||
    typeof override !== "object" ||
    Array.isArray(override) ||
    typeof base !== "object" ||
    base === null ||
    Array.isArray(base)
  ) {
    return (override === undefined ? base : (override as T));
  }
  const result: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [key, value] of Object.entries(override as Record<string, unknown>)) {
    const baseValue = (base as Record<string, unknown>)[key];
    result[key] = deepMerge(baseValue as never, value);
  }
  return result as T;
}

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const { data } = useGetSiteContent({
    query: {
      placeholderData: defaultSiteConfig as never,
      queryKey: getGetSiteContentQueryKey(),
    },
  });

  const merged = data
    ? deepMerge(defaultSiteConfig, data)
    : defaultSiteConfig;

  return (
    <SiteContentContext.Provider value={merged}>
      {children}
    </SiteContentContext.Provider>
  );
}
