import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { FlashList } from '@shopify/flash-list';

type Props<T> = {
  data: T[];
  renderItem: ({ item, index }: { item: T; index: number }) => React.ReactElement | null;
  keyExtractor: (item: T) => string;
  gap?: number;
  paddingBottom?: number;
  estimatedItemSize: number;
  ListHeaderComponent?: React.ReactElement | null;
  numColumns?: number;
  style?: ViewStyle;
  ListFooterComponent?: React.ReactElement | null;
  onEndReached?: () => void;
  onEndReachedThreshold?: number;
};

export default function GridFlashList<T>({ data, renderItem, keyExtractor, gap = 12, paddingBottom = 120, estimatedItemSize, ListHeaderComponent = null, numColumns = 2, style, ListFooterComponent = null, onEndReached, onEndReachedThreshold }: Props<T>) {
  return (
    <FlashList
      style={style}
      data={data}
      keyExtractor={(it) => keyExtractor(it)}
      numColumns={numColumns}
      estimatedItemSize={estimatedItemSize}
      ItemSeparatorComponent={() => <View style={{ height: gap }} />}
      contentContainerStyle={{ paddingBottom, paddingHorizontal: 16 }}
      ListHeaderComponent={ListHeaderComponent}
      ListFooterComponent={ListFooterComponent}
      onEndReached={onEndReached}
      onEndReachedThreshold={onEndReachedThreshold}
      renderItem={({ item, index }) => (
        <View style={{ marginRight: index % numColumns !== numColumns - 1 ? gap : 0 }}>
          {renderItem({ item, index })}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({});
