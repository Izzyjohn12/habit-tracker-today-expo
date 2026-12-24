import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppItem } from '../types';
import { theme } from '../theme';

export function StatsScreen({ items }: { items: AppItem[] }) {
  const total = items.length;
  const done = items.filter((i) => i.done).length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  return (
    <View style={styles.wrap}>
      <View style={styles.metric}>
        <Text style={styles.value}>{pct}%</Text>
        <Text style={styles.label}>Completion rate ({done} of {total})</Text>
        <View style={styles.barTrack}>
          <View style={[styles.barFill, { width: `${pct}%` }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, paddingHorizontal: 20 },
  metric: { backgroundColor: theme.surface, borderRadius: 18, padding: 20, borderWidth: 1, borderColor: theme.border, gap: 8 },
  value: { color: theme.accent, fontSize: 38, fontWeight: '800' },
  label: { color: theme.muted, fontSize: 14 },
  barTrack: { height: 10, borderRadius: 5, backgroundColor: 'rgba(255,255,255,0.08)', overflow: 'hidden', marginTop: 8 },
  barFill: { height: '100%', backgroundColor: theme.accent },
});