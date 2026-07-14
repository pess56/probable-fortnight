import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { mockPlan } from '../data/mockPlan';

export default function PlanScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.titular}>{mockPlan.titular}</Text>
        <Text style={styles.subtitle}>{mockPlan.operadora} · {mockPlan.tipoPlano}</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Carteirinha</Text>
          <Text style={styles.value}>{mockPlan.numeroCarteirinha}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Validade</Text>
          <Text style={styles.value}>{mockPlan.validade}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Coberturas</Text>
      <View style={styles.card}>
        {mockPlan.coberturas.map((c) => (
          <View key={c.nome} style={styles.coverageRow}>
            <Text style={styles.coverageDot(c.incluido)}>
              {c.incluido ? '✓' : '✕'}
            </Text>
            <Text style={styles.coverageName}>{c.nome}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Carências ativas</Text>
      <View style={styles.card}>
        {mockPlan.carencias.length === 0 ? (
          <Text style={styles.value}>Nenhuma carência ativa</Text>
        ) : (
          mockPlan.carencias.map((c) => (
            <View key={c.procedimento} style={styles.row}>
              <Text style={styles.label}>{c.procedimento}</Text>
              <Text style={styles.value}>{c.diasRestantes} dias restantes</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = {
  container: { flex: 1, backgroundColor: '#f2f4f7' },
  content: { padding: 16, paddingBottom: 32 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    gap: 8,
  },
  titular: { fontSize: 20, fontWeight: '700' as const, color: '#1a1a1a' },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 8 },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: '#444',
    marginBottom: 8,
    textTransform: 'uppercase' as const,
  },
  row: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    paddingVertical: 4,
  },
  label: { color: '#666', fontSize: 14 },
  value: { color: '#1a1a1a', fontSize: 14, fontWeight: '600' as const },
  coverageRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingVertical: 6,
  },
  coverageName: { fontSize: 14, color: '#1a1a1a', marginLeft: 8 },
  coverageDot: (incluido: boolean) => ({
    color: incluido ? '#1a8a4a' : '#c0392b',
    fontWeight: '700' as const,
    width: 18,
    textAlign: 'center' as const,
  }),
};
