import React from 'react';
import { ScrollView } from 'react-native';
import Chip from '../../ui/Chip';
import { FILTERS, FilterGroup } from '../../data/items';

type Props = {
  group: FilterGroup;
  selected: Set<string> | undefined;
  onToggle: (v: string) => void;
};

export default function OptionsRow({ group, selected, onToggle }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ flexGrow: 0 }}
      contentContainerStyle={{ paddingVertical: 8, gap: 8, alignItems: 'center', paddingHorizontal: 16 }}
    >
      {FILTERS[group].map((opt) => (
        <Chip key={opt} label={opt} selected={!!selected?.has(opt)} onPress={() => onToggle(opt)} />
      ))}
    </ScrollView>
  );
}
