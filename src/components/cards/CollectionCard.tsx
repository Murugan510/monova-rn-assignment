import React from 'react';
import { View, Image, Text, StyleSheet, useWindowDimensions } from 'react-native';
import Icon from '../../ui/Icon';
import { CollectionTile } from '../../data/collections';

const PADDING = 16;
const GAP = 12;

export default function CollectionCard({ item }: { item: CollectionTile }) {
  const { width } = useWindowDimensions();
  const cardW = (width - PADDING * 2 - GAP) / 2;
  const h = Math.round(cardW / (item.ratio || 1));
  return (
    <View style={[styles.card, { width: cardW, height: h }]}> 
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.bookmark}><Icon name="bookmark-outline" size={18} color="#333" /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  image: { width: '100%', height: '100%' },
  bookmark: { position: 'absolute', right: 8, bottom: 8, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 12, paddingHorizontal: 6, paddingVertical: 2 },
});
