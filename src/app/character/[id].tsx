import { useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import ActionButton from '@/components/ActionButton';
import CharacterCard from '@/components/CharacterCard';
import StatBar from '@/components/StatBar';
import { Colors } from '@/constants/Colors';
import { TEAM_CAPACITY, WEIGHTED_STAT, calculateTeamScore } from '@/constants/teamRules';
import { useCharacterData } from '@/context/CharactersContext';
import { useTeam } from '@/context/TeamContext';
import type { Character, CharacterStats } from '@/types/character';

const STAT_KEYS: (keyof CharacterStats)[] = ['power', 'defense', 'magic', 'speed'];

// Detay ekranı: yalnızca id ile açılır, karakter daha önce çekilen veriden bulunur.
export default function CharacterDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { characters, status, error, retry } = useCharacterData();

  if (status === 'loading') {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.gold} />
        <Text style={styles.message}>Yükleniyor...</Text>
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>{error}</Text>
        <ActionButton title="Tekrar Dene" onPress={retry} />
      </View>
    );
  }

  const character = characters.find((c) => c.id === Number(id));
  if (!character) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>Kahraman bulunamadı.</Text>
      </View>
    );
  }

  return <CharacterDetail character={character} />;
}

function CharacterDetail({ character }: { character: Character }) {
  const { add, remove, isInTeam, isFull } = useTeam();
  const [warning, setWarning] = useState<string | null>(null);

  const inTeam = isInTeam(character.id);
  const addDisabled = !inTeam && isFull;

  const handlePress = () => {
    if (inTeam) {
      remove(character.id);
      setWarning(null);
      return;
    }
    const result = add(character);
    setWarning(result.ok ? null : result.reason);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <CharacterCard character={character} inTeam={inTeam} onPress={() => {}} />
      <Text style={styles.description}>{character.description}</Text>

      <View style={styles.section}>
        {STAT_KEYS.map((key) => (
          <StatBar
            key={key}
            label={key}
            value={character.stats[key]}
            highlighted={key === WEIGHTED_STAT}
          />
        ))}
      </View>

      <Text style={styles.score}>Takıma katkısı: {calculateTeamScore([character])} puan</Text>

      {addDisabled && (
        <Text style={styles.warning}>
          Takım dolu ({TEAM_CAPACITY}/{TEAM_CAPACITY}). Eklemek için önce birini çıkar.
        </Text>
      )}
      {warning && <Text style={styles.warning}>{warning}</Text>}

      <ActionButton
        title={inTeam ? 'Takımdan Çıkar' : 'Takıma Ekle'}
        variant={inTeam ? 'danger' : 'primary'}
        disabled={addDisabled}
        onPress={handlePress}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 16, backgroundColor: Colors.background },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 16,
    backgroundColor: Colors.background,
  },
  message: { fontSize: 16, color: Colors.mutedDark, textAlign: 'center' },
  description: { fontSize: 15, color: Colors.mutedDark, lineHeight: 22 },
  section: { backgroundColor: Colors.white, borderRadius: 12, padding: 8, gap: 4 },
  score: { fontSize: 16, fontWeight: 'bold', color: Colors.navy },
  warning: { fontSize: 14, color: Colors.danger, fontWeight: '600' },
});
