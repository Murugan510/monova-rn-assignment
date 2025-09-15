import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions, Image } from 'react-native';
import { Outfit } from '../../data/outfits';
import Badge from '../../ui/Badge';

const PADDING = 16;
const GAP = 12;

export default function OutfitCard({ item }: { item: Outfit }) {
  const { width } = useWindowDimensions();
  const CARD_W = (width - PADDING * 2 - GAP) / 2;
  return (
    <View style={[styles.card, { width: CARD_W }]}> 
      <ImagesGrid imgs={item.images} />
      <View style={{ padding: 12 }}>
        <View style={{ flexDirection: 'row', marginBottom: 6 }}>
          {item.tags.map((t) => (
            <Badge key={t} label={t} />
          ))}
        </View>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
      </View>
    </View>
  );
}

function ImagesGrid({ imgs }: { imgs: any }) {
  return (
    <View style={styles.grid}> 
      <ImageBox uri={imgs.top} />
      <ImageBox uri={imgs.bag || imgs.outer} />
      <ImageBox uri={imgs.bottom} />
      <ImageBox uri={imgs.footwear} />
    </View>
  );
}

function ImageBox({ uri }: { uri?: string }) {
  if (!uri) return <View style={[styles.box, { backgroundColor: '#EFE9E4' }]} />;
  return <Image source={{ uri }} style={styles.box} />;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', padding: 12, gap: 10 },
  box: { flexBasis: '48%', aspectRatio: 1, borderRadius: 14 },
  title: { fontSize: 14, fontWeight: '800', color: '#292724' },
});
