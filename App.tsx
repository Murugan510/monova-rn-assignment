import React, { useMemo, useState } from 'react';
import { SafeAreaView, StatusBar, View, Text, StyleSheet } from 'react-native';
import SavedScreen from './src/screens/SavedScreen';

export default function App() {
  // Simple theme stub (could be expanded)
  const theme = useMemo(
    () => ({
      bg: '#F7F3EF',
      text: '#0E0D0C',
    }),
    []
  );

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle="dark-content" />
      <SavedScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
