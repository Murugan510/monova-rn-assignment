import React from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';

const TILE = '#EFE9E4';

export default function SectionSkeleton() {
  const { width } = useWindowDimensions();
  const horizontalPadding = 16;
  const cardWidth = width - horizontalPadding * 2;
  const height = Math.max(260, Math.min(420, Math.round(cardWidth * 0.72)));
  const gap = 12;

  return (
    <View style={[styles.card, { width: cardWidth, height }]}> 
      <View style={[styles.row, { gap }]}> 
        <View style={[styles.tile, styles.left, { backgroundColor: TILE }]} />
        <View style={[styles.col, { gap }]}> 
          <View style={[styles.tile, { flex: 1, backgroundColor: TILE }]} />
          <View style={[styles.tile, { flex: 1, backgroundColor: TILE }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignSelf: 'center',
    borderRadius: 20,
    backgroundColor: '#fff',
    padding: 12,
  },
  row: { flex: 1, flexDirection: 'row' },
  col: { flex: 1 },
  left: { flex: 1.08 },
  tile: { borderRadius: 18 },
});

