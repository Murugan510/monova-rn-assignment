import { buildPicsumUrl } from './picsum';

export type CatalogCategory = 'clothing' | 'bags' | 'shoes' | 'accessories';

export type Img = { id: string; url: string; width?: number; height?: number };

const UNSPLASH_KEY = process.env.EXPO_PUBLIC_UNSPLASH_KEY;

const UNSPLASH_QUERY: Record<CatalogCategory, string> = {
  clothing: 'apparel, clothing, dress, shirt, blouse, skirt, trousers, pants, fashion flat lay',
  bags: 'handbag, tote bag, purse, shoulder bag, leather bag',
  shoes: 'shoes, sandals, heels, sneakers, footwear product',
  accessories: 'jewelry, earrings, necklace, bracelet, accessories product',
};

const LOREM_KEYWORDS: Record<CatalogCategory, string> = {
  clothing: 'clothes,apparel,fashion',
  bags: 'bag,handbag',
  shoes: 'shoes,footwear,sandal',
  accessories: 'jewelry,accessory',
};

const PICSUM_FALLBACK: Record<CatalogCategory, number[]> = {
  clothing: [1060, 1027, 1025, 1011, 1003, 998, 983, 974],
  bags: [1069, 1059, 1044, 1039, 1023, 1015],
  shoes: [1084, 1074, 1062, 1037, 1028, 1000],
  accessories: [1080, 1076, 1066, 1053, 1049, 1031],
};

export async function fetchCategoryImages(
  category: CatalogCategory,
  count = 12,
  size = 800
): Promise<Img[]> {
  // 1) Prefer Unsplash API if key is provided
  if (UNSPLASH_KEY) {
    try {
      const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
        UNSPLASH_QUERY[category]
      )}&per_page=${count}&orientation=squarish&content_filter=high`;
      const res = await fetch(url, { headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` } });
      if (res.ok) {
        const json = await res.json();
        return (json.results || []).map((r: any) => ({ id: r.id, url: r.urls.small_s3 || r.urls.small }));
      }
    } catch (err) {
      console.warn('Unsplash fetch failed, falling back to LoremFlickr/Picsum', err);
    }
  }

  // 2) Fallback to LoremFlickr keyworded URLs (no key; category-aware but random)
  try {
    const imgs: Img[] = [];
    for (let i = 0; i < count; i++) {
      const seed = `${category}-${i}`;
      const url = `https://loremflickr.com/${size}/${size}/${encodeURIComponent(LOREM_KEYWORDS[category])}?lock=${i}&random=${seed}`;
      imgs.push({ id: seed, url });
    }
    return imgs;
  } catch (err) {
    console.warn('LoremFlickr generation failed, using Picsum curated IDs', err);
  }

  // 3) Last resort: curated Picsum IDs per category
  const ids = PICSUM_FALLBACK[category];
  return ids.slice(0, count).map((id, i) => ({ id: `${category}-${id}-${i}`, url: buildPicsumUrl(id, size, size) }));
}

