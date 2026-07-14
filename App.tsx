import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Pressable, SafeAreaView, Text, View } from 'react-native';
import DoctorFinderScreen from './src/screens/DoctorFinderScreen';
import PlanScreen from './src/screens/PlanScreen';

type Tab = 'plano' | 'medicos';

export default function App() {
  const [tab, setTab] = useState<Tab>('plano');

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ASF Saúde</Text>
      </View>

      <View style={styles.content}>
        {tab === 'plano' ? <PlanScreen /> : <DoctorFinderScreen />}
      </View>

      <View style={styles.tabBar}>
        <TabButton
          label="Meu Plano"
          active={tab === 'plano'}
          onPress={() => setTab('plano')}
        />
        <TabButton
          label="Buscar Médicos"
          active={tab === 'medicos'}
          onPress={() => setTab('medicos')}
        />
      </View>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

function TabButton({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable style={styles.tabButton} onPress={onPress}>
      <Text style={active ? styles.tabLabelActive : styles.tabLabel}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = {
  safeArea: { flex: 1, backgroundColor: '#f2f4f7' },
  header: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: '#1a56db',
  },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: '700' as const },
  content: { flex: 1 },
  tabBar: {
    flexDirection: 'row' as const,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    backgroundColor: '#fff',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center' as const,
  },
  tabLabel: { color: '#888', fontSize: 14, fontWeight: '600' as const },
  tabLabelActive: { color: '#1a56db', fontSize: 14, fontWeight: '700' as const },
};
