export type Item = {
  id: string;
  title: string;
  image: string;
  type: 'Top' | 'Bottom' | 'Footwear' | 'Accessory';
  style: string[]; // e.g., ['Crop','Wide Leg']
  mood: string[]; // e.g., ['Work','Leisure']
  color: string; // simple color name
};

export const ITEMS: Item[] = [
  {
    id: 'top-1',
    title: 'Knot Detail KnitTop',
    image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=1200',
    type: 'Top',
    style: ['Crop'],
    mood: ['Leisure'],
    color: 'Black',
  },
  {
    id: 'top-2',
    title: 'Motif Printed Blouse',
    image: 'https://images.unsplash.com/photo-1520975922284-9d7b27f3b1e8?w=1200',
    type: 'Top',
    style: ['Crop'],
    mood: ['Work','Leisure'],
    color: 'Blue',
  },
  {
    id: 'top-3',
    title: 'Cotton Poplin Shirt',
    image: 'https://images.unsplash.com/photo-1519362909365-f8591adb630f?w=1200',
    type: 'Top',
    style: ['Striped'],
    mood: ['Work'],
    color: 'Blue',
  },
  {
    id: 'bottom-1',
    title: 'Blue Denim Shorts',
    image: 'https://images.unsplash.com/photo-1520974735194-7d4b2b3f4f2b?w=1200',
    type: 'Bottom',
    style: ['Denim'],
    mood: ['Leisure'],
    color: 'Blue',
  },
  {
    id: 'bottom-2',
    title: 'Seamless Trousers',
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=1200',
    type: 'Bottom',
    style: ['Wide Leg'],
    mood: ['Work'],
    color: 'Brown',
  },
  {
    id: 'dress-1',
    title: 'Mint Knitted Dress',
    image: 'https://images.unsplash.com/photo-1520975919052-7ce7972b2e2d?w=1200',
    type: 'Top',
    style: ['Dress'],
    mood: ['Leisure','Party'],
    color: 'Green',
  },
  {
    id: 'foot-1',
    title: 'Strappy Sandals',
    image: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=1200',
    type: 'Footwear',
    style: ['Sandal'],
    mood: ['Leisure'],
    color: 'Brown',
  },
  {
    id: 'bag-1',
    title: 'Hobo Bag',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1200',
    type: 'Accessory',
    style: ['Leather'],
    mood: ['Work','Leisure'],
    color: 'Brown',
  },
  {
    id: 'ear-1',
    title: 'Dangle Earrings',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d1a025d05?w=1200',
    type: 'Accessory',
    style: ['Golden'],
    mood: ['Party','Work'],
    color: 'Gold',
  },
  {
    id: 'top-4',
    title: 'Soft Tee',
    image: 'https://images.unsplash.com/photo-1520975919052-7ce7972b2e2d?w=1200',
    type: 'Top',
    style: ['Basic'],
    mood: ['Leisure'],
    color: 'Grey',
  },
];

export const FILTERS = {
  Type: ['Top', 'Bottom', 'Footwear', 'Accessory'],
  Style: ['Crop', 'Striped', 'Wide Leg', 'Denim', 'Dress', 'Sandal', 'Leather', 'Golden', 'Basic'],
  Mood: ['Work', 'Leisure', 'Party'],
  Color: ['Black', 'Blue', 'Brown', 'Green', 'White', 'Gold', 'Grey'],
} as const;

export type FilterGroup = keyof typeof FILTERS;

