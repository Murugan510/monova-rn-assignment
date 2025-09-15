import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';

type Props = {
  label: string;
  leading?: string; // emoji or char
  onPress?: () => void;
  variant?: 'solid' | 'dashed';
  style?: ViewStyle;
  selected?: boolean;
  trailing?: string;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
};

export default function Chip({ label, leading, onPress, variant = 'solid', style, selected, trailing, leadingIcon, trailingIcon }: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={[
        styles.base,
        variant === 'dashed' ? styles.dashed : selected ? styles.selected : styles.solid,
        style,
      ]}
      onPress={onPress}
    >
      {leadingIcon || (leading ? <Text style={[styles.leading, selected && styles.textSelected]}>{leading}</Text> : null)}
      <Text style={[styles.text, selected && styles.textSelected]}>{label}</Text>
      {trailingIcon || (trailing ? <Text style={[styles.trailing, selected && styles.textSelected]}>{trailing}</Text> : null)}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    gap: 8,
  },
  solid: {
    borderWidth: 0,
    backgroundColor: '#fff',
  },
  selected: { backgroundColor: '#0E0D0C' },
  dashed: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#E1D8D0',
  },
  leading: { fontSize: 14 },
  text: { fontWeight: '700', color: '#3a3a3a' },
  trailing: { fontSize: 14 },
  textSelected: { color: '#fff' },
});
