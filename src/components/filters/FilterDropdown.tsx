import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FILTERS, FilterGroup } from '../../data/items';

type Props = {
  group: FilterGroup;
  selected?: Set<string>;
  onToggle: (val: string) => void;
};

export default function FilterDropdown({ group, selected, onToggle }: Props) {
  const options = FILTERS[group];
  return (
    <View style={styles.wrap}>
      {options.map((opt) => (
        <Row key={opt} label={opt} checked={!!selected?.has(opt)} onPress={() => onToggle(opt)} />
      ))}
    </View>
  );
}

function Row({ label, checked, onPress }: { label: string; checked: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.row}>
      <View style={[styles.checkbox, checked && styles.checkboxOn]}>
        {checked ? <Text style={styles.check}>✓</Text> : null}
      </View>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 16,
    paddingVertical: 4,
    marginTop: 6,
    borderWidth: 1,
    borderColor: '#EEE1D7',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10 },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#C9B7AA',
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  checkboxOn: { backgroundColor: '#0E0D0C', borderColor: '#0E0D0C' },
  check: { color: '#fff', fontSize: 12, lineHeight: 12 },
  label: { color: '#2b2b2b', fontWeight: '700' },
});

