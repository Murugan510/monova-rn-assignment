import { create } from 'zustand';
import { fetchPicsum, buildPicsumUrl } from '../services/picsum';
import type { CollectionSection } from '../data/collectionSections';
import { ITEMS, Item } from '../data/items';

export type SavedSection = CollectionSection & { saved: boolean };
export type SavedItem = Item & { saved: boolean };

type State = {
  initialized: boolean;
  collections: SavedSection[];
  outfits: SavedSection[];
  items: SavedItem[];
  init: () => Promise<void>;
  removeItem: (id: string) => void;
  removeCollection: (id: string) => void;
  removeOutfit: (id: string) => void;
};

export const useSaved = create<State>((set, get) => ({
  initialized: false,
  collections: [],
  outfits: [],
  items: [],
  async init() {
    if (get().initialized) return;
    try {
      // Pull a single Picsum page and slice into what we need
      const page = 1;
      const limit = 30; // default picsum
      const res = await fetchPicsum(page, limit);
      const urls = res.map((r) => buildPicsumUrl(r.id, 800, 800));

      // Build 10 sections (collections)
      const sections: SavedSection[] = [];
      const triplesCount = Math.floor(urls.length / 3);
      const collectionsCount = Math.min(10, triplesCount);
      for (let i = 0; i < collectionsCount; i++) {
        sections.push({
          id: `col-${i}`,
          left: urls[i * 3],
          topRight: urls[i * 3 + 1],
          bottomRight: urls[i * 3 + 2],
          saved: true,
        });
      }

      // Outfits can reuse the same sections (next 10 triples if available)
      const outfits: SavedSection[] = [];
      const outfitsCount = Math.min(10, triplesCount);
      // If we have >= 20 triples, start from 10 to use different images; otherwise reuse from 0
      const outfitsStart = triplesCount >= 20 ? 10 : 0;
      for (let i = 0; i < outfitsCount; i++) {
        const tripleIndex = (outfitsStart + i) % Math.max(1, triplesCount);
        outfits.push({
          id: `out-${i}`,
          left: urls[tripleIndex * 3],
          topRight: urls[tripleIndex * 3 + 1],
          bottomRight: urls[tripleIndex * 3 + 2],
          saved: true,
        });
      }

      // Items — pair first 10 of our metadata with first 10 urls
      const items: SavedItem[] = ITEMS.slice(0, 10).map((it, idx) => ({
        ...it,
        id: `${it.id}-s${idx}`,
        image: urls[idx % urls.length],
        saved: true,
      }));

      set({ collections: sections, outfits, items, initialized: true });
    } catch {
      // Even if fetch fails, mark initialized to avoid loops; empty will show skeleton -> empty
      set({ initialized: true });
    }
  },
  removeItem(id) {
    set((s) => ({ items: s.items.filter((i) => i.id !== id) }));
  },
  removeCollection(id) {
    set((s) => ({ collections: s.collections.filter((c) => c.id !== id) }));
  },
  removeOutfit(id) {
    set((s) => ({ outfits: s.outfits.filter((o) => o.id !== id) }));
  },
}));

