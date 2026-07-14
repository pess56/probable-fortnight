import * as Location from 'expo-location';
import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { especialidades, mockDoctors } from '../data/mockDoctors';
import { Doctor } from '../types';
import { distanceInKm } from '../utils/distance';

type Coords = { latitude: number; longitude: number };

export default function DoctorFinderScreen() {
  const [coords, setCoords] = useState<Coords | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [especialidade, setEspecialidade] = useState('Todas');

  async function handleUseLocation() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permissão de localização negada. Mostrando lista sem distância.');
        setLoading(false);
        return;
      }
      const position = await Location.getCurrentPositionAsync({});
      setCoords({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });
    } catch (err) {
      setErrorMsg('Não foi possível obter sua localização. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  const doctors = useMemo(() => {
    const filtered = mockDoctors.filter(
      (d) => especialidade === 'Todas' || d.especialidade === especialidade
    );

    if (!coords) {
      return filtered
        .slice()
        .sort((a, b) => a.nome.localeCompare(b.nome))
        .map((d) => ({ doctor: d, distanceKm: null as number | null }));
    }

    return filtered
      .map((d) => ({
        doctor: d,
        distanceKm: distanceInKm(
          coords.latitude,
          coords.longitude,
          d.latitude,
          d.longitude
        ),
      }))
      .sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0));
  }, [coords, especialidade]);

  return (
    <View style={styles.container}>
      <View style={styles.locationBar}>
        {coords ? (
          <Text style={styles.locationText}>
            📍 Mostrando médicos mais próximos da sua localização
          </Text>
        ) : (
          <Pressable
            style={styles.locationButton}
            onPress={handleUseLocation}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.locationButtonText}>
                📍 Usar minha localização
              </Text>
            )}
          </Pressable>
        )}
        {errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterBar}
        contentContainerStyle={{ paddingHorizontal: 12, gap: 8 }}
      >
        {especialidades.map((esp) => (
          <Pressable
            key={esp}
            onPress={() => setEspecialidade(esp)}
            style={[
              styles.filterChip,
              esp === especialidade && styles.filterChipActive,
            ]}
          >
            <Text
              style={[
                styles.filterChipText,
                esp === especialidade && styles.filterChipTextActive,
              ]}
            >
              {esp}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <FlatList
        data={doctors}
        keyExtractor={(item) => item.doctor.id}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        renderItem={({ item }) => (
          <DoctorCard doctor={item.doctor} distanceKm={item.distanceKm} />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Nenhum médico encontrado para essa especialidade.
          </Text>
        }
      />
    </View>
  );
}

function DoctorCard({
  doctor,
  distanceKm,
}: {
  doctor: Doctor;
  distanceKm: number | null;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.doctorName}>{doctor.nome}</Text>
        {distanceKm !== null && (
          <Text style={styles.distance}>{distanceKm.toFixed(1)} km</Text>
        )}
      </View>
      <Text style={styles.specialty}>{doctor.especialidade}</Text>
      <Text style={styles.address}>{doctor.endereco}</Text>
      <Text style={styles.phone}>{doctor.telefone}</Text>
    </View>
  );
}

const styles = {
  container: { flex: 1, backgroundColor: '#f2f4f7' },
  locationBar: { padding: 16, gap: 8 },
  locationButton: {
    backgroundColor: '#1a56db',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center' as const,
  },
  locationButtonText: { color: '#fff', fontWeight: '600' as const },
  locationText: { color: '#1a1a1a', fontSize: 14 },
  errorText: { color: '#c0392b', fontSize: 13 },
  filterBar: { flexGrow: 0, marginBottom: 4 },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#e5e8ec',
  },
  filterChipActive: { backgroundColor: '#1a56db' },
  filterChipText: { color: '#444', fontSize: 13, fontWeight: '600' as const },
  filterChipTextActive: { color: '#fff' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    gap: 4,
  },
  cardHeader: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
  },
  doctorName: { fontSize: 16, fontWeight: '700' as const, color: '#1a1a1a' },
  distance: { fontSize: 14, fontWeight: '700' as const, color: '#1a56db' },
  specialty: { fontSize: 13, color: '#1a56db', fontWeight: '600' as const },
  address: { fontSize: 13, color: '#666' },
  phone: { fontSize: 13, color: '#666' },
  emptyText: { textAlign: 'center' as const, color: '#666', marginTop: 24 },
};
