export type PicsumApiImage = {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
};

export function buildPicsumUrl(id: string | number, width = 800, height = 800) {
  // Append .jpg to ensure a file ending which helps some caches/CDNs and RN Web image heuristics
  return `https://picsum.photos/id/${id}/${Math.round(width)}/${Math.round(height)}.jpg`;
}

export async function fetchPicsum(page = 1, limit = 60): Promise<PicsumApiImage[]> {
  const res = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`);
  if (!res.ok) throw new Error(`Picsum ${res.status}`);
  return (await res.json()) as PicsumApiImage[];
}
