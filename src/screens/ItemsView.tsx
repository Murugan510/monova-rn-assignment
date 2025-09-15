import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { FilterGroup, Item, ITEMS } from '../data/items';
import { useSaved } from '../store/saved';
import FilterGroupBar from '../components/filters/FilterGroupBar';
import ActivePills from '../components/filters/ActivePills';
import FilterModal from '../components/filters/FilterModal';
import GridFlashList from '../components/lists/GridFlashList';
import ItemCard from '../components/cards/ItemCard';
 

const { width } = Dimensions.get('window');
const PAD = 16;
const GAP = 12;
const W = (width - PAD * 2 - GAP) / 2;

export default function ItemsView({ header }: { header?: React.ReactElement }) {
  const [openGroup, setOpenGroup] = useState<FilterGroup | null>(null);
  const [selected, setSelected] = useState<{ [K in FilterGroup]?: Set<string> }>({});
  const { items: savedItems, initialized, init, removeItem } = useSaved();
  React.useEffect(() => { init(); }, [init]);

  const itemsWithPics = useMemo<Item[]>(() => savedItems, [savedItems]);
  const results = useMemo(() => filterItems(itemsWithPics, selected), [itemsWithPics, selected]);
  const isEmpty = results.length === 0;

  const toggle = (g: FilterGroup, val: string) => {
    setSelected((prev) => {
      const next = new Set(prev[g] ?? []);
      if (next.has(val)) next.delete(val);
      else next.add(val);
      return { ...prev, [g]: next };
    });
  };

  const clearOne = (g: FilterGroup, val: string) => {
    setSelected((prev) => {
      const next = new Set(prev[g] ?? []);
      next.delete(val);
      return { ...prev, [g]: next };
    });
  };

  const clearAll = () => setSelected({});

  const handleOpenGroup = (g: FilterGroup) => setOpenGroup((prev) => (prev === g ? null : g));

  const Header = (
    <View>
      {header}
      <FilterGroupBar selected={selected} onOpen={handleOpenGroup} activeGroup={openGroup || undefined} />
      <ActivePills selected={selected} onRemove={clearOne} onClearAll={clearAll} />
    </View>
  );

  if (!initialized && itemsWithPics.length === 0) {
    const skeletons = Array.from({ length: 6 }, (_, i) => ({ id: `sk-${i}` }));
    return (
      <View style={{ flex: 1 }}>
        <GridFlashList
          style={{ flex: 1 }}
          ListHeaderComponent={Header}
          data={skeletons as any}
          keyExtractor={(it: any) => it.id}
          estimatedItemSize={260}
          renderItem={() => <View style={styles.skeletonCard} />}
        />
      </View>
    );
  }

  if (isEmpty) {
    return (
      <View style={{ flex: 1 }}>
        <GridFlashList
          style={{ flex: 1 }}
          ListHeaderComponent={Header}
          ListFooterComponent={
            <View style={styles.emptyWrap}>
              <Text style={styles.emptyTitle}>No items match</Text>
              <Text style={styles.emptySub}>Try removing some filters.</Text>
            </View>
          }
          data={[] as any}
          keyExtractor={() => '__empty'}
          estimatedItemSize={260}
          renderItem={() => null}
        />
        {openGroup && (
          <FilterModal
            visible={!!openGroup}
            group={openGroup}
            selected={selected[openGroup]}
            onToggle={(v) => toggle(openGroup!, v)}
            onClose={() => setOpenGroup(null)}
            onClear={() => setSelected((prev) => ({ ...prev, [openGroup!]: new Set() }))}
          />
        )}
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <GridFlashList
        style={{ flex: 1 }}
        ListHeaderComponent={Header}
        data={results}
        keyExtractor={(it) => it.id}
        estimatedItemSize={260}
        renderItem={({ item }) => <ItemCard item={item} onToggleSaved={(id) => removeItem(id)} />}
      />
      {/* Modal overlay for category options */}
      {openGroup && (
        <FilterModal
          visible={!!openGroup}
          group={openGroup}
          selected={selected[openGroup]}
          onToggle={(v) => toggle(openGroup!, v)}
          onClose={() => setOpenGroup(null)}
          onClear={() => setSelected((prev) => ({ ...prev, [openGroup!]: new Set() }))}
        />
      )}
    </View>
  );
}

function SkeletonGrid() {
  const cells = Array.from({ length: 6 }, (_, i) => i);
  return (
    <View style={{ paddingTop: 8 }}>
      <View style={{ flexDirection: 'row', gap: GAP, marginBottom: GAP }}>
        <Skeleton />
        <Skeleton />
      </View>
      <View style={{ flexDirection: 'row', gap: GAP, marginBottom: GAP }}>
        <Skeleton />
        <Skeleton />
      </View>
      <View style={{ flexDirection: 'row', gap: GAP, marginBottom: GAP }}>
        <Skeleton />
        <Skeleton />
      </View>
    </View>
  );
}

function Skeleton() {
  return <View style={[styles.skeletonCard]} />;
}

function filterItems(list: Item[], selected: { [K in FilterGroup]?: Set<string> }) {
  return list.filter((it) => {
    // For each group that has selections, match at least one
    const groups: FilterGroup[] = ['Type', 'Style', 'Mood', 'Color'];
    return groups.every((g) => {
      const sel = selected[g];
      if (!sel || sel.size === 0) return true;
      switch (g) {
        case 'Type':
          return sel.has(it.type);
        case 'Style':
          return it.style.some((s) => sel.has(s));
        case 'Mood':
          return it.mood.some((m) => sel.has(m));
        case 'Color':
          return sel.has(it.color);
      }
    });
  });
}

const styles = StyleSheet.create({
  groupRow: { },
  pillsRow: { },
  optionsRow: { },
  emptyWrap: { alignItems: 'center', paddingVertical: 48 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#2c2c2c' },
  emptySub: { fontSize: 14, color: '#6b6b6b', marginTop: 6 },
  skeletonCard: { width: W, height: W, borderRadius: 16, backgroundColor: '#EFE9E4' },
});
