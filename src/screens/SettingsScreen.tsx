import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { theme } from '../theme';

export function SettingsScreen({ onClearAll }: { onClearAll: () => void }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.card}>
        <Text style={styles.title}>Backend Mode</Text>
        <Text style={styles.sub}>UI Only</Text>
      </View>
      <TouchableOpacity style={styles.dangerBtn} onPress={onClearAll}>
        <Text style={styles.dangerText}>Clear All Items</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, paddingHorizontal: 20, gap: 12 },
  card: { backgroundColor: theme.surface, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: theme.border },
  title: { color: theme.text, fontSize: 15, fontWeight: '600' },
  sub: { color: theme.muted, fontSize: 13, marginTop: 4 },
  dangerBtn: { backgroundColor: 'rgba(248,113,113,0.14)', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  dangerText: { color: '#F87171', fontWeight: '700' },
});