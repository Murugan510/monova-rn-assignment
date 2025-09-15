import { useEffect, useState } from 'react';
import { fetchPicsum, buildPicsumUrl, PicsumApiImage } from '../services/picsum';

export type PicsumImage = {
  id: string;
  url: string;
  width: number;
  height: number;
};

export function usePicsum(count = 24) {
  const [images, setImages] = useState<PicsumImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const load = async () => {
    try {
      setLoading(true);
      const list = await fetchPicsum(1, Math.max(10, count));
      const mapped = list.map((im) => ({
        id: im.id,
        url: buildPicsumUrl(im.id, 800, 800),
        width: im.width,
        height: im.height,
      }));
      setImages(mapped);
    } catch (e: any) {
      setError(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  return { images, loading, error, refresh: load };
}

