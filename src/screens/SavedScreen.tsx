import React, { useMemo, useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, useWindowDimensions, ScrollView } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import SegmentedTabs from '../ui/SegmentedTabs';
import Chip from '../ui/Chip';
import Icon from '../ui/Icon';
import Fab from '../ui/Fab';
import BottomBar from '../ui/BottomBar';
import ItemsView from './ItemsView';
import OutfitsView from './OutfitsView';
import CollectionCard from '../components/cards/CollectionCard';
import { COLLECTION_TILES } from '../data/collections';
import CollectionSectionCard from '../components/cards/CollectionSectionCard';
import { COLLECTION_SECTIONS } from '../data/collectionSections';
import { useSaved } from '../store/saved';
import SectionSkeleton from '../components/skeletons/SectionSkeleton';
import { useCategories } from '../store/categories';
import TextInputModal from '../components/common/TextInputModal';

const { width } = Dimensions.get('window');
const CONTENT_PADDING = 16;
const CARD_GUTTER = 12;
const NUM_COLUMNS = 2;
const CARD_WIDTH = (width - CONTENT_PADDING * 2 - CARD_GUTTER) / NUM_COLUMNS;

type GridItem = {
  id: string;
  image: string;
  ratio?: number; // w/h
};

const sample: GridItem[] = COLLECTION_TILES;

export default function SavedScreen() {
  const [tab, setTab] = useState<'Collections' | 'Outfits' | 'Items'>('Collections');
  const { width: winW } = useWindowDimensions();
  const cardWidth = winW - CONTENT_PADDING * 2;
  const sectionHeight = Math.max(260, Math.min(420, Math.round(cardWidth * 0.72)));
  const { collections, initialized, init, removeCollection } = useSaved();
  useEffect(() => { init(); }, [init]);
  const { chips, selected, toggle, addChip, isSelected } = useCategories();
  const [showAdd, setShowAdd] = useState(false);

  const PageHeader = (
    <View>
      <View style={styles.headerTop}>
        <Text style={styles.title}>Saved</Text>
        <SegmentedTabs
          items={['Collections', 'Outfits', 'Items']}
          value={tab}
          onChange={(v) => setTab(v as any)}
          style={styles.tabBar}
        />
      </View>
    </View>
  );

  return (
    <View style={styles.screen}>

      {/* Content: each tab manages its own vertical scroll */}
      {tab === 'Collections' && (
        !initialized ? (
          <FlashList
            data={Array.from({ length: 6 }, (_, i) => ({ id: `sk-${i}` }))}
            keyExtractor={(it) => it.id as string}
            estimatedItemSize={sectionHeight}
            ListHeaderComponent={
              <View>
                <View style={{ paddingHorizontal: CONTENT_PADDING }}>
                  {PageHeader}
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingHorizontal: CONTENT_PADDING, paddingVertical: 8 }}>
                  <Chip label="Add new" variant="dashed" leadingIcon={<Icon name="plus" type="feather" size={16} color="#6b6b6b" />} onPress={() => setShowAdd(true)} />
                  {chips.map((c) => (
                    <Chip key={c} label={c} onPress={() => toggle(c)} style={isSelected(c) ? { backgroundColor: '#F2E7DF', borderWidth: 1, borderColor: '#E9DCD2' } : undefined} />
                  ))}
                </ScrollView>
              </View>
            }
            ItemSeparatorComponent={() => <View style={{ height: CARD_GUTTER }} />}
            contentContainerStyle={{ paddingBottom: 96, paddingTop: 8, paddingHorizontal: CONTENT_PADDING }}
            renderItem={() => <SectionSkeleton />}
          />
        ) : (
          <>
            <FlashList
              data={collections}
              keyExtractor={(it) => it.id}
              estimatedItemSize={sectionHeight}
              ListHeaderComponent={
                <View>
                  <View style={{ paddingHorizontal: CONTENT_PADDING }}>
                    {PageHeader}
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingHorizontal: CONTENT_PADDING, paddingVertical: 8 }}>
                    <Chip label="Add new" variant="dashed" leadingIcon={<Icon name="plus" type="feather" size={16} color="#6b6b6b" />} onPress={() => setShowAdd(true)} />
                    {chips.map((c) => (
                      <Chip key={c} label={c} onPress={() => toggle(c)} style={isSelected(c) ? { backgroundColor: '#F2E7DF', borderWidth: 1, borderColor: '#E9DCD2' } : undefined} />
                    ))}
                  </ScrollView>
                </View>
              }
              ItemSeparatorComponent={() => <View style={{ height: CARD_GUTTER }} />}
              renderItem={({ item }) => <CollectionSectionCard section={item as any} onToggleSaved={(id) => removeCollection(id)} />}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 96, paddingTop: 8, paddingHorizontal: CONTENT_PADDING }}
              overrideItemLayout={(_, __, layout) => {
                layout.size = sectionHeight + CARD_GUTTER; // include separator spacing
              }}
            />
            <TextInputModal
              visible={showAdd}
              title="New Tag"
              placeholder="e.g. Workwear"
              onCancel={() => setShowAdd(false)}
              onSubmit={(v) => { addChip(v); setShowAdd(false); }}
            />
          </>
        )
      )}

      {tab === 'Items' && <ItemsView header={<View style={{ paddingHorizontal: CONTENT_PADDING }}>{PageHeader}</View>} />}
      {tab === 'Outfits' && <OutfitsView header={<View style={{ paddingHorizontal: CONTENT_PADDING }}>{PageHeader}</View>} />}

      <Fab label="✨" onPress={() => {}} />
      <BottomBar active="Saved" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F7F3EF' },
  headerTop: { paddingTop: 8 },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0E0D0C',
    marginBottom: 12,
  },
  tabBar: { marginBottom: 12 },
  chipsRow: { gap: 10, paddingVertical: 8 },
  placeholderWrap: { alignItems: 'center', paddingVertical: 48 },
  placeholderTitle: { fontSize: 18, fontWeight: '700', color: '#2c2c2c' },
  placeholderSub: { fontSize: 14, color: '#6b6b6b', marginTop: 6 },
});
