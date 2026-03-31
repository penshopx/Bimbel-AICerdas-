// ============================================================
// IN-MEMORY CACHE LAYER (TTL-based)
// ============================================================

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
  hits: number;
  createdAt: number;
}

const cache: Map<string, CacheEntry<unknown>> = new Map();

export function cacheSet<T>(key: string, data: T, ttlSeconds: number = 300): void {
  cache.set(key, {
    data,
    expiresAt: Date.now() + ttlSeconds * 1000,
    hits: 0,
    createdAt: Date.now(),
  });
}

export function cacheGet<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  entry.hits++;
  return entry.data as T;
}

export function cacheDelete(key: string): void {
  cache.delete(key);
}

export function cacheClear(): void {
  cache.clear();
}

export function cacheStats(): { size: number; entries: string[]; totalHits: number } {
  let totalHits = 0;
  for (const entry of cache.values()) {
    totalHits += entry.hits;
  }
  return {
    size: cache.size,
    entries: Array.from(cache.keys()),
    totalHits,
  };
}

export function cacheGetOrSet<T>(key: string, factory: () => T, ttlSeconds: number = 300): T {
  const cached = cacheGet<T>(key);
  if (cached !== null) return cached;
  const data = factory();
  cacheSet(key, data, ttlSeconds);
  return data;
}
