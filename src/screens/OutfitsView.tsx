import React from 'react';
import { ActivityIndicator, StyleSheet, useWindowDimensions, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import CollectionSectionCard from '../components/cards/CollectionSectionCard';
import SectionSkeleton from '../components/skeletons/SectionSkeleton';
import { useSaved } from '../store/saved';

export default function OutfitsView({ header }: { header?: React.ReactElement }) {
  const { width } = useWindowDimensions();
  const horizontalPadding = 16; // mirrors card component
  const cardWidth = width - horizontalPadding * 2;
  const itemHeight = Math.max(260, Math.min(420, Math.round(cardWidth * 0.72)));

  const { outfits, initialized, init, removeOutfit } = useSaved();
  React.useEffect(() => { init(); }, [init]);

  if (!initialized) {
    const skeletons = Array.from({ length: 6 }, (_, i) => ({ id: `sk-${i}` }));
    return (
      <FlashList
        data={skeletons}
        keyExtractor={(it) => it.id as string}
        estimatedItemSize={itemHeight}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={header || null}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        contentContainerStyle={{ paddingBottom: 96, paddingTop: 8, paddingHorizontal: 16 }}
        overrideItemLayout={(_, __, layout) => {
          layout.size = itemHeight + 12;
        }}
        renderItem={() => <SectionSkeleton />}
      />
    );
  }

  return (
    <FlashList
      data={outfits}
      keyExtractor={(it) => it.id}
      estimatedItemSize={itemHeight}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={header || null}
      ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      contentContainerStyle={{ paddingBottom: 96, paddingTop: 8, paddingHorizontal: 16 }}
      overrideItemLayout={(_, __, layout) => {
        layout.size = itemHeight + 12; // include separator
      }}
      renderItem={({ item }) => <CollectionSectionCard section={item as any} onToggleSaved={(id) => removeOutfit(id)} />}
    />
  );
}

const styles = StyleSheet.create({});
