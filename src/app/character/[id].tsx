import { useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import ActionButton from '@/components/ActionButton';
import CharacterCard from '@/components/CharacterCard';
import ScreenHeader from '@/components/ScreenHeader';
import StatBar from '@/components/StatBar';
import { Colors, SkyGradient, StatColors } from '@/constants/Colors';
import { TEAM_CAPACITY, WEIGHTED_STAT, calculateTeamScore } from '@/constants/teamRules';
import { useCharacterData } from '@/context/CharactersContext';
import { useTeam } from '@/context/TeamContext';
import type { Character, CharacterStats } from '@/types/character';

const STAT_KEYS: (keyof CharacterStats)[] = ['power', 'defense', 'magic', 'speed'];

// Detay ekranı: yalnızca id ile açılır, karakter daha önce çekilen veriden bulunur.
export default function CharacterDetailScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader title="Kahraman Detayı" onBack={() => router.back()} />
      <DetailBody />
    </SafeAreaView>
  );
}

// Yükleniyor / hata / bulunamadı durumlarını ayırır.
function DetailBody() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { characters, status, error, retry } = useCharacterData();

  if (status === 'loading') {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.goldDark} />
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
      <CharacterCard character={character} large>
        <Text style={styles.description}>{character.description}</Text>
      </CharacterCard>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>İstatistikler</Text>
        {STAT_KEYS.map((key) => (
          <StatBar
            key={key}
            label={key}
            value={character.stats[key]}
            color={StatColors[key]}
            highlighted={key === WEIGHTED_STAT}
          />
        ))}
      </View>

      <View style={styles.scoreBox}>
        <Text style={styles.scoreLabel}>Takıma katkısı</Text>
        <Text style={styles.scoreValue}>{calculateTeamScore([character])} puan</Text>
      </View>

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
  screen: { flex: 1, backgroundImage: SkyGradient },
  container: { padding: 16, paddingTop: 0, gap: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 16 },
  message: { fontSize: 16, color: Colors.mutedDark, textAlign: 'center' },
  description: { fontSize: 14, color: Colors.mutedDark, lineHeight: 21 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 12,
    gap: 4,
    boxShadow: '0 2px 8px rgba(27, 35, 64, 0.08)',
  },
  cardTitle: { fontSize: 20, fontWeight: '800', color: Colors.text, margin: 8 },
  scoreBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.goldLight,
    backgroundColor: Colors.goldPastel,
  },
  scoreLabel: { fontSize: 15, fontWeight: '700', color: Colors.text },
  scoreValue: { fontSize: 22, fontWeight: '900', color: Colors.goldDark },
  warning: { fontSize: 14, color: Colors.danger, fontWeight: '600', textAlign: 'center' },
});
