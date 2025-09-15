import React, { useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Icon from '../../ui/Icon';

type Props = {
  visible: boolean;
  title?: string;
  placeholder?: string;
  onCancel: () => void;
  onSubmit: (value: string) => void;
};

export default function TextInputModal({ visible, title = 'Add New', placeholder = 'Enter name', onCancel, onSubmit }: Props) {
  const [value, setValue] = useState('');
  const submit = () => {
    onSubmit(value);
    setValue('');
  };

  const Body = (
    <Pressable style={styles.overlay} onPress={onCancel}>
      <Pressable style={styles.card} onPress={() => {}}>
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          <TouchableOpacity onPress={onCancel} style={styles.iconBtn}><Icon name="close" type="mci" size={22} /></TouchableOpacity>
        </View>
        <View style={styles.content}>
          <TextInput value={value} onChangeText={setValue} placeholder={placeholder} style={styles.input} autoFocus />
          <TouchableOpacity onPress={submit} style={styles.primaryBtn} accessibilityLabel="Add">
            <Text style={styles.btnText}>Add</Text>
          </TouchableOpacity>
        </View>
      </Pressable>
    </Pressable>
  );

  if (Platform.OS === 'web') return visible ? Body : null;
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      {Body}
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', inset: 0 as any, backgroundColor: 'rgba(0,0,0,0.2)', alignItems: 'center', justifyContent: 'center', padding: 16 },
  card: { width: '92%', maxWidth: 420, backgroundColor: '#fff', borderRadius: 16, paddingVertical: 10, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 20, shadowOffset: { width: 0, height: 8 } },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14, paddingVertical: 8 },
  title: { fontSize: 18, fontWeight: '800' },
  iconBtn: { padding: 6 },
  content: { padding: 14 },
  input: { borderWidth: 1, borderColor: '#E9DCD2', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 12 },
  primaryBtn: { backgroundColor: '#0E0D0C', borderRadius: 12, alignItems: 'center', paddingVertical: 10 },
  btnText: { color: '#fff', fontWeight: '800' },
});

