import { SWRConfiguration } from 'swr';
import { fetcher } from '../services/api';

export const swrConfig: SWRConfiguration = {
  fetcher,
  // Revalidation
  revalidateOnFocus: false,         // Do not refetch when window regains focus
  revalidateOnReconnect: true,      // Refetch when reconnected
  revalidateIfStale: true,          // Refetch if data is stale
  
  // Performance
  dedupingInterval: 2000,           // Dedupe requests within 2s
  focusThrottleInterval: 5000,      // Throttle revalidation on focus
  
  // Error handling
  errorRetryCount: 3,               // Retry failed requests 3 times
  errorRetryInterval: 5000,         // Wait 5s between retries
  shouldRetryOnError: true,
  
  // Cache management
  suspense: false,                  // Set true if using React Suspense
  keepPreviousData: true,           // Keep old data while fetching new
};
