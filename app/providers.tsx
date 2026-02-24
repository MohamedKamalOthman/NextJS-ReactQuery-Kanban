// In Next.js, this file would be called: app/providers.jsx
"use client";
import {
  QueryClient,
  QueryClientProvider as QueryClientProviderBase,
} from "@tanstack/react-query";

import {
  TASKS_QUERY_GC_TIME_MS,
  TASKS_QUERY_STALE_TIME_MS,
  TASKS_REFETCH_ON_MOUNT,
  TASKS_REFETCH_ON_RECONNECT,
  TASKS_REFETCH_ON_WINDOW_FOCUS,
} from "@/api/tasks";

let browserQueryClient: QueryClient | undefined = undefined;

export const makeQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: TASKS_QUERY_STALE_TIME_MS,
        gcTime: TASKS_QUERY_GC_TIME_MS,
        refetchOnMount: TASKS_REFETCH_ON_MOUNT,
        refetchOnWindowFocus: TASKS_REFETCH_ON_WINDOW_FOCUS,
        refetchOnReconnect: TASKS_REFETCH_ON_RECONNECT,
      },
    },
  });
};

function getQueryClient() {
  if (typeof window === "undefined") {
    return makeQueryClient();
  } else {
    if (!browserQueryClient) browserQueryClient = makeQueryClient();
    return browserQueryClient;
  }
}

export const QueryClientProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const queryClient = getQueryClient();

  return (
    <QueryClientProviderBase client={queryClient}>
      {children}
    </QueryClientProviderBase>
  );
};
