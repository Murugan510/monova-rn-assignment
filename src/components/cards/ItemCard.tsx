import React from 'react';
import { View, Image, Text, StyleSheet, useWindowDimensions, TouchableOpacity } from 'react-native';
import Icon from '../../ui/Icon';
import { Item } from '../../data/items';
import Badge from '../../ui/Badge';

const PADDING = 16;
const GAP = 12;

type Props = { item: Item; saved?: boolean; onToggleSaved?: (id: string) => void };

export default function ItemCard({ item, saved = true, onToggleSaved }: Props) {
  const { width } = useWindowDimensions();
  const W = (width - PADDING * 2 - GAP) / 2;
  return (
    <View style={[styles.card, { width: W }]}> 
      <Image source={{ uri: item.image }} style={{ width: '100%', height: W }} />
      <View style={{ padding: 10 }}>
        <View style={{ flexDirection: 'row', marginBottom: 6 }}>
          {item.style.slice(0, 2).map((s) => (
            <Badge key={s} label={s} />
          ))}
        </View>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
      </View>
      <TouchableOpacity style={styles.bookmark} accessibilityRole="button" accessibilityLabel="Save item" onPress={() => onToggleSaved && onToggleSaved(item.id)}>
        <Icon name={saved ? 'bookmark' : 'bookmark-outline'} size={18} color={saved ? '#C8C8C8' : '#9a9a9a'} />
      </TouchableOpacity>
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
  title: { fontSize: 12, color: '#292724', fontWeight: '700' },
  bookmark: { position: 'absolute', right: 8, top: 8, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 12, paddingHorizontal: 6, paddingVertical: 2 },
});
