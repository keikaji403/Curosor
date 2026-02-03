/**
 * Local storage utilities for persisting docs and prototypes.
 * Uses IndexedDB for larger data and localStorage for metadata.
 */

const STORAGE_KEYS = {
  DOCS: 'minimal-hub-docs',
  PROTOTYPES: 'minimal-hub-prototypes',
} as const;

export interface Doc {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

export interface Prototype {
  id: string;
  title: string;
  componentCode: string; // React component code as a string
  createdAt: number;
  updatedAt: number;
}

/**
 * Get all docs from local storage.
 */
export function getDocs(): Doc[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEYS.DOCS);
  return stored ? JSON.parse(stored) : [];
}

/**
 * Save a doc to local storage.
 */
export function saveDoc(doc: Doc): void {
  if (typeof window === 'undefined') return;
  const docs = getDocs();
  const existingIndex = docs.findIndex((d) => d.id === doc.id);
  if (existingIndex >= 0) {
    docs[existingIndex] = { ...doc, updatedAt: Date.now() };
  } else {
    docs.push({ ...doc, createdAt: Date.now(), updatedAt: Date.now() });
  }
  localStorage.setItem(STORAGE_KEYS.DOCS, JSON.stringify(docs));
}

/**
 * Delete a doc by ID.
 */
export function deleteDoc(id: string): void {
  if (typeof window === 'undefined') return;
  const docs = getDocs().filter((d) => d.id !== id);
  localStorage.setItem(STORAGE_KEYS.DOCS, JSON.stringify(docs));
}

/**
 * Get all prototypes from local storage.
 */
export function getPrototypes(): Prototype[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEYS.PROTOTYPES);
  return stored ? JSON.parse(stored) : [];
}

/**
 * Save a prototype to local storage.
 */
export function savePrototype(prototype: Prototype): void {
  if (typeof window === 'undefined') return;
  const prototypes = getPrototypes();
  const existingIndex = prototypes.findIndex((p) => p.id === prototype.id);
  if (existingIndex >= 0) {
    prototypes[existingIndex] = { ...prototype, updatedAt: Date.now() };
  } else {
    prototypes.push({
      ...prototype,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  }
  localStorage.setItem(STORAGE_KEYS.PROTOTYPES, JSON.stringify(prototypes));
}

/**
 * Delete a prototype by ID.
 */
export function deletePrototype(id: string): void {
  if (typeof window === 'undefined') return;
  const prototypes = getPrototypes().filter((p) => p.id !== id);
  localStorage.setItem(STORAGE_KEYS.PROTOTYPES, JSON.stringify(prototypes));
}
