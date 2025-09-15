import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

export default function Badge({ label }: { label: string }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#F0EAE5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    marginRight: 6,
  },
  text: { fontSize: 12, color: '#6b6b6b', fontWeight: '700' },
});

