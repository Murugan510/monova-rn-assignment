import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';

type Props = {
  items: string[];
  value: string;
  onChange: (val: string) => void;
  style?: ViewStyle;
};

export default function SegmentedTabs({ items, value, onChange, style }: Props) {
  return (
    <View style={[styles.wrap, style]}> 
      {items.map((it) => {
        const active = it === value;
        return (
          <TouchableOpacity
            key={it}
            style={styles.slot}
            onPress={() => onChange(it)}
            activeOpacity={0.9}
          >
            <View style={[styles.pill, active && styles.pillActive]}>
              <Text style={[styles.label, active && styles.labelActive]}>{it}</Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 22,
    alignSelf: 'stretch',
    width: '100%',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E9DCD2',
    backgroundColor: 'transparent',
  },
  // Three equal-width slots, centered content
  slot: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  pill: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 16 },
  pillActive: { backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 1 },
  label: { color: '#6b6b6b', fontWeight: '800' },
  labelActive: { color: '#0E0D0C' },
});
