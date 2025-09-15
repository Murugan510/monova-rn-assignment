import { create } from 'zustand';
import { CatalogCategory, fetchCategoryImages } from '../services/images';
import { fetchPicsum, buildPicsumUrl } from '../services/picsum';

type State = {
  categories: Partial<Record<CatalogCategory, string[]>>;
  picsumPages: Record<number, string[]>;
  inFlight: Set<string>;
  preloadCategory: (category: CatalogCategory, count?: number) => Promise<string[]>;
  getCategory: (category: CatalogCategory) => string[];
  preloadPicsum: (page: number, limit?: number) => Promise<string[]>;
};

export const useImageCache = create<State>((set, get) => ({
  categories: {},
  picsumPages: {},
  inFlight: new Set<string>(),
  async preloadCategory(category, count = 10) {
    const key = `cat:${category}:${count}`;
    const { inFlight } = get();
    if (inFlight.has(key)) return get().getCategory(category);
    inFlight.add(key);
    try {
      const list = await fetchCategoryImages(category, count, 800);
      set((s) => ({ categories: { ...s.categories, [category]: list.map((i) => i.url) } }));
      return list.map((i) => i.url);
    } catch {
      return get().getCategory(category);
    } finally {
      inFlight.delete(key);
    }
  },
  getCategory(category) {
    return get().categories[category] ?? [];
  },
  async preloadPicsum(page, limit = 30) {
    if (get().picsumPages[page]) return get().picsumPages[page];
    const res = await fetchPicsum(page, limit);
    const urls = res.map((im) => buildPicsumUrl(im.id, 800, 800));
    set((s) => ({ picsumPages: { ...s.picsumPages, [page]: urls } }));
    return urls;
  },
}));

