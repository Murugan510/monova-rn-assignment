import React from 'react';
import { ScrollView, TouchableOpacity, Text, ViewStyle } from 'react-native';
import { FilterGroup } from '../../data/items';

type Props = {
  selected: { [K in FilterGroup]?: Set<string> };
  onRemove: (g: FilterGroup, val: string) => void;
  onClearAll: () => void;
  style?: ViewStyle;
};

export default function ActivePills({ selected, onRemove, onClearAll, style }: Props) {
  const any = Object.values(selected).some((s) => s && s.size);
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ flexGrow: 0 }}
      contentContainerStyle={[{ paddingVertical: 6, gap: 8, alignItems: 'center', paddingHorizontal: 16 }, style]}
    > 
      {(['Type','Style','Mood','Color'] as FilterGroup[]).flatMap((g) =>
        Array.from(selected[g] ?? []).map((v) => (
          <TouchableOpacity key={`${g}-${v}`} style={pill} onPress={() => onRemove(g, v)}>
            <Text style={pillText}>{v}</Text>
            <Text style={pillX}>×</Text>
          </TouchableOpacity>
        ))
      )}
      {any ? (
        <TouchableOpacity style={[pill, clearAll]} onPress={onClearAll}>
          <Text style={[pillText, { color: '#F0743E' }]}>Clear</Text>
        </TouchableOpacity>
      ) : null}
    </ScrollView>
  );
}

const pill = { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 8 } as ViewStyle;
const pillText = { fontSize: 12, fontWeight: '700', color: '#4e4e4e', marginRight: 6 } as any;
const pillX = { fontSize: 14, color: '#9a9a9a' } as any;
const clearAll = { borderColor: '#F0743E', borderWidth: 1, backgroundColor: 'transparent' } as any;
