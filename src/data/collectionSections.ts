export type CollectionSection = {
  id: string;
  left: string; // big tile image
  topRight: string;
  bottomRight: string;
};

export const COLLECTION_SECTIONS: CollectionSection[] = [
  {
    id: 'c1',
    left: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1200',
    topRight: 'https://images.unsplash.com/photo-1520975922284-9d7b27f3b1e8?w=1200',
    bottomRight: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1200',
  },
  {
    id: 'c2',
    left: 'https://images.unsplash.com/photo-1519744346363-5940e87a6f72?w=1200',
    topRight: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=1200',
    bottomRight: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=1200',
  },
  {
    id: 'c3',
    left: 'https://images.unsplash.com/photo-1520974735194-7d4b2b3f4f2b?w=1200',
    topRight: 'https://images.unsplash.com/photo-1519362909365-f8591adb630f?w=1200',
    bottomRight: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=1200',
  },
];

