import React from 'react';
import { View, Image, StyleSheet, Text, useWindowDimensions } from 'react-native';
import Icon from '../../ui/Icon';
import type { CollectionSection } from '../../data/collectionSections';

const SURFACE = '#fff';
const TILE = '#F3EEE8';

export default function CollectionSectionCard({ section, saved = true, onToggleSaved }: { section: CollectionSection; saved?: boolean; onToggleSaved?: (id: string) => void }) {
  const { width } = useWindowDimensions();
  const horizontalPadding = 16;
  const cardWidth = width - horizontalPadding * 2;
  const height = Math.max(260, Math.min(420, Math.round(cardWidth * 0.72)));
  const gap = 12;

  return (
    <View style={[styles.card, { width: cardWidth, height }]}> 
      <View style={[styles.row, { gap }]}> 
        <View style={[styles.tile, styles.left, { backgroundColor: TILE }]}> 
          <Image source={{ uri: section.left }} style={styles.image} resizeMode="contain" />
        </View>
        <View style={[styles.col, { gap }]}> 
          <View style={[styles.tile, { flex: 1, backgroundColor: TILE }]}> 
            <Image source={{ uri: section.topRight }} style={styles.image} resizeMode="contain" />
          </View>
          <View style={[styles.tile, { flex: 1, backgroundColor: TILE }]}> 
            <Image source={{ uri: section.bottomRight }} style={styles.image} resizeMode="contain" />
          </View>
        </View>
      </View>

      <View style={styles.bookmark}>
        <Text onPress={() => onToggleSaved && onToggleSaved(section.id)}>
          <Icon name={saved ? 'bookmark' : 'bookmark-outline'} size={18} color={saved ? '#C8C8C8' : '#9a9a9a'} />
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignSelf: 'center',
    borderRadius: 20,
    backgroundColor: SURFACE,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  row: { flex: 1, flexDirection: 'row' },
  col: { flex: 1 },
  left: { flex: 1.08 },
  tile: { borderRadius: 18, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  image: { width: '92%', height: '92%' },
  bookmark: {
    position: 'absolute',
    right: 14,
    bottom: 12,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
});
