import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from './Icon';

type Props = {
  active?: 'Home' | 'Shop' | 'Saved';
};

export default function BottomBar({ active = 'Saved' }: Props) {
  return (
    <View style={styles.bar}>
      <TabIcon name="home-variant-outline" activeName="home-variant" active={active === 'Home'} />
      <TabIcon name="view-grid-outline" activeName="view-grid" active={active === 'Shop'} />
      <TabIcon name="bookmark-outline" activeName="bookmark" active={active === 'Saved'} />
    </View>
  );
}

function TabIcon({ name, activeName, active }: { name: string; activeName: string; active?: boolean }) {
  return (
    <View style={[styles.item, active && styles.activeWrap]}>
      <Icon name={active ? activeName : name} size={22} color={active ? '#F0743E' : '#C9A28E'} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 68,
    backgroundColor: '#fff',
    borderTopColor: '#EAE3DC',
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  item: { padding: 8, borderRadius: 12 },
  activeWrap: { backgroundColor: 'transparent' },
});
