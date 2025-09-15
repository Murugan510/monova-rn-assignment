import React from 'react';
import { ScrollView } from 'react-native';
import Chip from '../../ui/Chip';
import Icon from '../../ui/Icon';
import { FilterGroup } from '../../data/items';

type Props = {
  selected: { [K in FilterGroup]?: Set<string> };
  onOpen: (g: FilterGroup) => void;
  activeGroup?: FilterGroup | null;
};

export default function FilterGroupBar({ selected, onOpen, activeGroup }: Props) {
  const groups: FilterGroup[] = ['Type', 'Style', 'Mood', 'Color'];
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ flexGrow: 0 }}
      contentContainerStyle={{ paddingVertical: 8, gap: 10, alignItems: 'center', paddingHorizontal: 16 }}
    >
      {groups.map((g) => {
        const label = g; // no count next to category label (Figma)
        const isActive = g === activeGroup;
        return (
          <Chip
            key={g}
            label={label}
            trailingIcon={<Icon name="chevron-down" type="feather" color={isActive ? '#0E0D0C' : '#6b6b6b'} size={16} />}
            onPress={() => onOpen(g)}
            style={isActive ? { backgroundColor: '#F2E7DF', borderWidth: 1, borderColor: '#E9DCD2' } : undefined}
          />
        );
      })}
    </ScrollView>
  );
}
