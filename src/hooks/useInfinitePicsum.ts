import { useCallback, useEffect, useRef, useState } from 'react';
import { buildPicsumUrl, fetchPicsum, PicsumApiImage } from '../services/picsum';

export type PicsumThumb = { id: string; url: string };

type Opts = { pageSize?: number; startPage?: number; imageSize?: number };

export function useInfinitePicsum(opts: Opts = {}) {
  const pageSize = opts.pageSize ?? 24;
  const startPage = opts.startPage ?? 1;
  const imageSize = opts.imageSize ?? 800;

  const [page, setPage] = useState(startPage - 1);
  const [items, setItems] = useState<PicsumThumb[]>([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const inFlight = useRef(false);

  const map = useCallback((arr: PicsumApiImage[]) =>
    arr.map((im) => ({ id: im.id, url: buildPicsumUrl(im.id, imageSize, imageSize) })), [imageSize]);

  const loadNext = useCallback(async () => {
    if (inFlight.current || !hasMore) return;
    inFlight.current = true;
    try {
      const nextPage = page + 1;
      const res = await fetchPicsum(nextPage, pageSize);
      const mapped = map(res);
      setItems((prev) => {
        const seen = new Set(prev.map((p) => p.id));
        const merged = [...prev, ...mapped.filter((m) => !seen.has(m.id))];
        return merged;
      });
      setPage(nextPage);
      setHasMore(res.length >= pageSize);
    } finally {
      inFlight.current = false;
      setInitialLoading(false);
      setLoadingMore(false);
    }
  // 'map' already captures imageSize; including 'imageSize' separately is redundant
  }, [hasMore, page, pageSize, map]);

  const refresh = useCallback(async () => {
    setItems([]);
    setPage(startPage - 1);
    setHasMore(true);
    setInitialLoading(true);
    await loadNext();
  }, [startPage, loadNext]);

  useEffect(() => {
    loadNext();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onEndReached = () => {
    if (!loadingMore && !initialLoading && hasMore) {
      setLoadingMore(true);
      loadNext();
    }
  };

  return { items, onEndReached, initialLoading, loadingMore, hasMore, refresh };
}

