import { useEffect, useState } from 'react';
import { CatalogCategory, Img, fetchCategoryImages } from '../services/images';

export function useCategoryImages(category: CatalogCategory, count = 12) {
  const [images, setImages] = useState<Img[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  async function load() {
    try {
      setLoading(true);
      const res = await fetchCategoryImages(category, count);
      setImages(res);
    } catch (e: any) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, count]);

  return { images, loading, error, refresh: load };
}

