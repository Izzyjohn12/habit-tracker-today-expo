import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppItem } from '../types';
import { theme } from '../theme';

export function HomeScreen({
  items,
  onAdd,
  onToggle,
  onDelete,
}: {
  items: AppItem[];
  onAdd: (title: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const [draft, setDraft] = useState('');
  return (
    <View style={styles.wrap}>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Add an item..."
          placeholderTextColor={theme.muted}
          value={draft}
          onChangeText={setDraft}
        />
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => {
            if (draft.trim()) {
              onAdd(draft.trim());
              setDraft('');
            }
          }}
        >
          <Ionicons name="add" size={22} color="#0B0E14" />
        </TouchableOpacity>
      </View>
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>habit tracker with today, progress, settings and sync storage</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity style={styles.checkRow} onPress={() => onToggle(item.id)}>
              <Ionicons
                name={item.done ? 'checkmark-circle' : 'ellipse-outline'}
                size={22}
                color={item.done ? theme.accent : theme.muted}
              />
              <Text style={[styles.itemTitle, item.done && styles.itemDone]}>{item.title}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onDelete(item.id)}>
              <Ionicons name="trash-outline" size={20} color={theme.muted} />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, paddingHorizontal: 20 },
  inputRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  input: { flex: 1, backgroundColor: theme.surface, color: theme.text, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, borderWidth: 1, borderColor: theme.border },
  addBtn: { width: 48, height: 48, borderRadius: 12, backgroundColor: theme.accent, alignItems: 'center', justifyContent: 'center' },
  list: { gap: 10, paddingBottom: 24 },
  card: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: theme.surface, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: theme.border },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  itemTitle: { color: theme.text, fontSize: 15, flexShrink: 1 },
  itemDone: { textDecorationLine: 'line-through', color: theme.muted },
  empty: { color: theme.muted, textAlign: 'center', marginTop: 32, lineHeight: 20 },
});