import type { BrandAsset, BrandKit, VaultBackupPayload } from '../types/brand';

const DB_NAME = 'markvault_local_db';
const DB_VERSION = 1;
const STORE_META = 'vault_meta';
const STORE_BLOBS = 'asset_blobs';
const ACTIVE_BRAND_KEY = 'markvault_active_brand_id';

interface StoredBlobRecord {
  key: string;
  mimeType: string;
  blob: Blob;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_META)) {
        db.createObjectStore(STORE_META);
      }
      if (!db.objectStoreNames.contains(STORE_BLOBS)) {
        db.createObjectStore(STORE_BLOBS, { keyPath: 'key' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadVaultState(): Promise<{
  brands: BrandKit[] | null;
  assets: BrandAsset[] | null;
}> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_META, 'readonly');
    const store = tx.objectStore(STORE_META);
    const brandsReq = store.get('brands');
    const assetsReq = store.get('assets');

    tx.oncomplete = () => {
      resolve({
        brands: (brandsReq.result as BrandKit[] | undefined) ?? null,
        assets: (assetsReq.result as BrandAsset[] | undefined) ?? null,
      });
    };
    tx.onerror = () => reject(tx.error);
  });
}

export async function saveVaultState(brands: BrandKit[], assets: BrandAsset[]): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_META, 'readwrite');
    const store = tx.objectStore(STORE_META);
    store.put(brands, 'brands');
    store.put(assets, 'assets');
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function saveBlob(key: string, blob: Blob, mimeType: string): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_BLOBS, 'readwrite');
    const store = tx.objectStore(STORE_BLOBS);
    const record: StoredBlobRecord = { key, mimeType, blob };
    store.put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getBlob(key: string): Promise<Blob | null> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_BLOBS, 'readonly');
    const store = tx.objectStore(STORE_BLOBS);
    const req = store.get(key);
    req.onsuccess = () => {
      const record = req.result as StoredBlobRecord | undefined;
      resolve(record ? record.blob : null);
    };
    req.onerror = () => reject(req.error);
  });
}

export async function deleteBlob(key: string): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_BLOBS, 'readwrite');
    const store = tx.objectStore(STORE_BLOBS);
    store.delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getAllBlobs(): Promise<Record<string, StoredBlobRecord>> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_BLOBS, 'readonly');
    const store = tx.objectStore(STORE_BLOBS);
    const req = store.getAll();
    req.onsuccess = () => {
      const records = (req.result as StoredBlobRecord[]) || [];
      const map: Record<string, StoredBlobRecord> = {};
      for (const rec of records) {
        map[rec.key] = rec;
      }
      resolve(map);
    };
    req.onerror = () => reject(req.error);
  });
}

export function getActiveBrandId(): string | null {
  try {
    return localStorage.getItem(ACTIVE_BRAND_KEY);
  } catch {
    return null;
  }
}

export function setActiveBrandId(id: string): void {
  try {
    localStorage.setItem(ACTIVE_BRAND_KEY, id);
  } catch {
    // ignore storage errors in restricted environments
  }
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

function base64ToBlob(base64: string, mimeType: string): Blob {
  const byteChars = atob(base64);
  const byteNumbers = new Array(byteChars.length);
  for (let i = 0; i < byteChars.length; i++) {
    byteNumbers[i] = byteChars.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  return new Blob([byteArray], { type: mimeType });
}

export async function exportFullVaultBackup(
  brands: BrandKit[],
  assets: BrandAsset[]
): Promise<VaultBackupPayload> {
  const allBlobs = await getAllBlobs();
  const serializedBlobs: Record<string, { mimeType: string; base64: string }> = {};

  for (const [key, rec] of Object.entries(allBlobs)) {
    serializedBlobs[key] = {
      mimeType: rec.mimeType,
      base64: await blobToBase64(rec.blob),
    };
  }

  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    brands,
    assets,
    blobs: serializedBlobs,
  };
}

export async function importFullVaultBackup(payload: VaultBackupPayload): Promise<{
  brands: BrandKit[];
  assets: BrandAsset[];
}> {
  if (!payload || !Array.isArray(payload.brands) || !Array.isArray(payload.assets)) {
    throw new Error('Invalid MarkVault backup file structure.');
  }
  if (payload.blobs && typeof payload.blobs === 'object') {
    for (const [key, item] of Object.entries(payload.blobs)) {
      if (item && item.base64) {
        const blob = base64ToBlob(item.base64, item.mimeType || 'application/octet-stream');
        await saveBlob(key, blob, item.mimeType || 'application/octet-stream');
      }
    }
  }
  await saveVaultState(payload.brands, payload.assets);
  return { brands: payload.brands, assets: payload.assets };
}

export async function computeVaultStorageStats(): Promise<{
  blobCount: number;
  totalBlobBytes: number;
}> {
  const blobs = await getAllBlobs();
  let totalBlobBytes = 0;
  const keys = Object.keys(blobs);
  for (const k of keys) {
    totalBlobBytes += blobs[k].blob.size;
  }
  return { blobCount: keys.length, totalBlobBytes };
}
