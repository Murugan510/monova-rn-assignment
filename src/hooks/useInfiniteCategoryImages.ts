import { useCallback, useEffect, useRef, useState } from 'react';
import { CatalogCategory, Img, fetchCategoryImages } from '../services/images';

type Opts = { pageSize?: number };

export function useInfiniteCategoryImages(category: CatalogCategory, opts: Opts = {}) {
  const pageSize = opts.pageSize ?? 24;
  const [page, setPage] = useState(0);
  const [items, setItems] = useState<Img[]>([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const inFlight = useRef(false);

  const loadNext = useCallback(async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    try {
      const res = await fetchCategoryImages(category, pageSize, 800);
      // Some providers don't paginate reliably without auth; emulate by just fetching more and appending.
      setItems((prev) => [...prev, ...res]);
      setPage((p) => p + 1);
    } finally {
      inFlight.current = false;
      setInitialLoading(false);
      setLoadingMore(false);
    }
  }, [category, pageSize]);

  useEffect(() => {
    // reset when category changes
    setItems([]);
    setPage(0);
    setInitialLoading(true);
    loadNext();
  }, [category, loadNext]);

  const onEndReached = () => {
    if (!loadingMore && !initialLoading) {
      setLoadingMore(true);
      loadNext();
    }
  };

  return { items, onEndReached, initialLoading, loadingMore };
}

