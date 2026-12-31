import { LocalJsonDataStore } from './local-store';
import { SupabaseDataStore } from './supabase-store';
import type { DataStore } from './types';

let singletonStore: DataStore | null = null;

export function getDataStore(): DataStore {
  if (singletonStore) return singletonStore;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (supabaseUrl && serviceKey && anonKey) {
    singletonStore = new SupabaseDataStore(supabaseUrl, serviceKey, anonKey);
  } else {
    singletonStore = new LocalJsonDataStore(process.env.LOCAL_DATA_DIR);
  }

  return singletonStore!;
}

export function setDataStoreForTests(store: DataStore | null): void {
  singletonStore = store;
}

export function isLocalDemoMode(): boolean {
  return !(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.SUPABASE_SERVICE_ROLE_KEY &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
