import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, Platform, Pressable } from 'react-native';
import { FILTERS, FilterGroup } from '../../data/items';
import Icon from '../../ui/Icon';

type Props = {
  visible: boolean;
  group: FilterGroup;
  selected?: Set<string>;
  onToggle: (val: string) => void;
  onClose: () => void;
  onClear: () => void;
};

export default function FilterModal({ visible, group, selected, onToggle, onClose, onClear }: Props) {
  const options = FILTERS[group];
  const Body = (
    <Pressable style={styles.overlay} onPress={onClose}>
      <Pressable style={styles.card} onPress={() => {}}>
        <View style={styles.header}>
          <Text style={styles.title}>{group}</Text>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            {selected && selected.size > 0 ? (
              <TouchableOpacity onPress={onClear} style={styles.clear} accessibilityLabel="Clear selections">
                <Icon name="close-circle-outline" size={20} color="#F0743E" />
                <Text style={styles.clearText}>Clear</Text>
              </TouchableOpacity>
            ) : null}
            <TouchableOpacity onPress={onClose} accessibilityLabel="Close" style={styles.closeBtn}>
              <Icon name="close" type="mci" size={22} color="#2b2b2b" />
            </TouchableOpacity>
          </View>
        </View>
        <ScrollView style={{ maxHeight: 380 }} contentContainerStyle={{ paddingBottom: 12 }}>
          {options.map((opt) => (
            <Row key={opt} label={opt} checked={!!selected?.has(opt)} onPress={() => onToggle(opt)} />
          ))}
        </ScrollView>
      </Pressable>
    </Pressable>
  );

  if (Platform.OS === 'web') {
    return visible ? Body : null;
  }
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      {Body}
    </Modal>
  );
}

function Row({ label, checked, onPress }: { label: string; checked: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.row}>
      <View style={[styles.checkbox, checked && styles.checkboxOn]}>{checked ? <Icon name="check" type="feather" size={14} color="#fff" /> : null}</View>
      <Text style={styles.rowLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.1)', alignItems: 'center', justifyContent: 'flex-start', paddingTop: 120 },
  card: { width: '92%', maxWidth: 520, borderRadius: 18, backgroundColor: '#fff', paddingVertical: 10, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 20, shadowOffset: { width: 0, height: 8 }, elevation: 6 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14, paddingVertical: 8 },
  title: { fontSize: 18, fontWeight: '800', color: '#2b2b2b' },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 12 },
  checkbox: { width: 22, height: 22, borderRadius: 6, borderWidth: 1.2, borderColor: '#C9B7AA', marginRight: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  checkboxOn: { backgroundColor: '#0E0D0C', borderColor: '#0E0D0C' },
  rowLabel: { color: '#2b2b2b', fontWeight: '700' },
  clear: { flexDirection: 'row', alignItems: 'center' },
  clearText: { color: '#F0743E', fontWeight: '700', marginLeft: 4 },
  closeBtn: { padding: 6, borderRadius: 16, backgroundColor: 'transparent' },
});
