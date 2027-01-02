import { LocalJsonDataStore } from './local-store';
import { SupabaseDataStore } from './supabase-store';
import type { DataStore } from './types';

const globalForStore = globalThis as typeof globalThis & {
  __coachDataStore?: DataStore | null;
};

export function getDataStore(): DataStore {
  if (globalForStore.__coachDataStore) {
    return globalForStore.__coachDataStore;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.COACH_SERVICE_ROLE_KEY;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (supabaseUrl && serviceKey && anonKey) {
    globalForStore.__coachDataStore = new SupabaseDataStore(
      supabaseUrl,
      serviceKey,
      anonKey,
    );
  } else {
    globalForStore.__coachDataStore = new LocalJsonDataStore(
      process.env.LOCAL_DATA_DIR,
    );
  }

  return globalForStore.__coachDataStore;
}

export function setDataStoreForTests(store: DataStore | null): void {
  globalForStore.__coachDataStore = store;
}

export function isLocalDemoMode(): boolean {
  return !(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.COACH_SERVICE_ROLE_KEY) &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
