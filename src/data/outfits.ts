export type Outfit = {
  id: string;
  title: string;
  tags: string[];
  images: { top?: string; bottom?: string; footwear?: string; outer?: string; bag?: string };
};

export const OUTFITS: Outfit[] = [
  {
    id: 'o1',
    title: 'Mint Dress + Sandal',
    tags: ['Leisure'],
    images: {
      top: 'https://images.unsplash.com/photo-1520975919052-7ce7972b2e2d?w=1200',
      footwear: 'https://images.unsplash.com/photo-1519744346363-5940e87a6f72?w=1200',
      bag: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1200',
    },
  },
  {
    id: 'o2',
    title: 'Blue Shirt + Denim',
    tags: ['Work','Striped'],
    images: {
      top: 'https://images.unsplash.com/photo-1519362909365-f8591adb630f?w=1200',
      bottom: 'https://images.unsplash.com/photo-1520974735194-7d4b2b3f4f2b?w=1200',
      bag: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1200',
    },
  },
  {
    id: 'o3',
    title: 'Wide Leg + Tee',
    tags: ['Work'],
    images: {
      top: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=1200',
      bottom: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=1200',
      footwear: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=1200',
    },
  },
];

