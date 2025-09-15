import { useCallback, useEffect, useRef, useState } from 'react';
import { buildPicsumUrl, fetchPicsum, PicsumApiImage } from '../services/picsum';
import type { CollectionSection } from '../data/collectionSections';

type Opts = { pageSize?: number; imageSize?: number };

export function useInfinitePicsumSections(opts: Opts = {}) {
  const pageSize = opts.pageSize ?? 30; // picsum default 30
  const imageSize = opts.imageSize ?? 800;

  const [page, setPage] = useState(0);
  const [sections, setSections] = useState<CollectionSection[]>([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const bufferRef = useRef<string[]>([]);
  const inFlight = useRef(false);

  const pushToSections = (urls: string[]) => {
    const buf = bufferRef.current.concat(urls);
    const nextSections: CollectionSection[] = [];
    while (buf.length >= 3) {
      const left = buf.shift()!;
      const topRight = buf.shift()!;
      const bottomRight = buf.shift()!;
      nextSections.push({ id: `ps-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, left, topRight, bottomRight });
    }
    bufferRef.current = buf;
    if (nextSections.length) setSections((prev) => [...prev, ...nextSections]);
  };

  const loadNext = useCallback(async () => {
    if (inFlight.current || !hasMore) return;
    inFlight.current = true;
    try {
      const nextPage = page + 1;
      const res = await fetchPicsum(nextPage, pageSize);
      const urls = res.map((r: PicsumApiImage) => buildPicsumUrl(r.id, imageSize, imageSize));
      pushToSections(urls);
      setPage(nextPage);
      setHasMore(res.length >= pageSize);
    } finally {
      inFlight.current = false;
      setInitialLoading(false);
      setLoadingMore(false);
    }
  }, [page, pageSize, imageSize, hasMore]);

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

  return { sections, onEndReached, initialLoading, loadingMore, hasMore };
}

