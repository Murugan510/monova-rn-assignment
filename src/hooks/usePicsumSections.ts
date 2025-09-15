import { useMemo } from 'react';
import { usePicsum } from './usePicsum';
import type { CollectionSection } from '../data/collectionSections';

export function usePicsumSections(sectionCount = 6): { sections: CollectionSection[]; loading: boolean } {
  const imgCount = sectionCount * 3;
  const { images, loading } = usePicsum(imgCount);

  const sections = useMemo<CollectionSection[]>(() => {
    if (!images.length) return [];
    const out: CollectionSection[] = [];
    for (let i = 0; i < sectionCount; i++) {
      const a = images[(i * 3) % images.length];
      const b = images[(i * 3 + 1) % images.length];
      const c = images[(i * 3 + 2) % images.length];
      out.push({ id: `psec-${i}`, left: a.url, topRight: b.url, bottomRight: c.url });
    }
    return out;
  }, [images, sectionCount]);

  return { sections, loading };
}

