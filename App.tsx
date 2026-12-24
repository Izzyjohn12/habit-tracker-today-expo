import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { HeaderBar } from './src/components/HeaderBar';
import { HomeScreen } from './src/screens/HomeScreen';
import { StatsScreen } from './src/screens/StatsScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { AppItem, AppTab } from './src/types';
import { theme } from './src/theme';

export default function App() {
  const [tab, setTab] = useState<AppTab>('home');
  const [items, setItems] = useState<AppItem[]>([
    { id: '1', title: 'Customize this starter in Happy Izzy', done: false, createdAt: Date.now() },
  ]);

  const addItem = (title: string) =>
    setItems((prev) => [{ id: String(Date.now()), title, done: false, createdAt: Date.now() }, ...prev]);
  const toggleItem = (id: string) =>
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, done: !it.done } : it)));
  const deleteItem = (id: string) =>
    setItems((prev) => prev.filter((it) => it.id !== id));

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <HeaderBar
        title="Habit Tracker Today"
        subtitle={tab === 'home' ? 'Your workspace' : tab === 'stats' ? 'Progress overview' : 'Preferences'}
      />
      <View style={styles.body}>
        {tab === 'home' && <HomeScreen items={items} onAdd={addItem} onToggle={toggleItem} onDelete={deleteItem} />}
        {tab === 'stats' && <StatsScreen items={items} />}
        {tab === 'settings' && <SettingsScreen onClearAll={() => setItems([])} />}
      </View>
      <View style={styles.tabBar}>
        {([
          ['home', 'Home', 'home-outline'],
          ['stats', 'Stats', 'bar-chart-outline'],
          ['settings', 'Settings', 'settings-outline'],
        ] as const).map(([key, label, icon]) => (
          <TouchableOpacity key={key} style={styles.tabBtn} onPress={() => setTab(key)}>
            <Ionicons name={icon} size={20} color={tab === key ? theme.accent : theme.muted} />
            <Text style={[styles.tabLabel, tab === key && styles.tabLabelActive]}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg },
  body: { flex: 1 },
  tabBar: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: theme.border, backgroundColor: theme.surface, paddingVertical: 10 },
  tabBtn: { flex: 1, alignItems: 'center', gap: 2, minHeight: 44, justifyContent: 'center' },
  tabLabel: { color: theme.muted, fontSize: 11, fontWeight: '600' },
  tabLabelActive: { color: theme.accent },
});