import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import ActionButton from '@/components/ActionButton';
import CharacterCard from '@/components/CharacterCard';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors, SkyGradient } from '@/constants/Colors';
import { TEAM_CAPACITY } from '@/constants/teamRules';
import { useTeam } from '@/context/TeamContext';

// Lacivert özet kartı: takım doluluğu ve takım puanı.
function TeamSummary({ count, score }: { count: number; score: number }) {
  return (
    <View style={styles.summary}>
      <View style={styles.summaryPart}>
        <Text style={styles.summaryLabel}>Takım</Text>
        <Text style={styles.summaryCount}>
          {count}/{TEAM_CAPACITY}
        </Text>
        <View style={styles.slots}>
          {Array.from({ length: TEAM_CAPACITY }, (_, i) => (
            <View key={i} style={[styles.slot, i < count && styles.slotFilled]} />
          ))}
        </View>
      </View>
      <View style={styles.divider} />
      <View style={styles.summaryPart}>
        <Text style={styles.summaryLabel}>Takım Puanı</Text>
        <Text style={styles.summaryScore}>{score}</Text>
      </View>
    </View>
  );
}

// Takımım: takımdaki kahramanlar, Çıkar butonları ve takım puanı.
export default function TeamScreen() {
  const { team, score, remove } = useTeam();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Takımım" showBadge />
      <TeamSummary count={team.length} score={score} />

      {team.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.message}>Takımın henüz boş. Kahramanlardan seçerek başla.</Text>
          <ActionButton title="Kahramanlara Git" onPress={() => router.navigate('/characters')} />
        </View>
      ) : (
        <FlatList
          data={team}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          ListHeaderComponent={<Text style={styles.sectionTitle}>Takımdaki Kahramanlar</Text>}
          renderItem={({ item }) => (
            <CharacterCard
              character={item}
              inTeam
              onPress={() => router.push(`/character/${item.id}`)}
            >
              <ActionButton title="Çıkar" variant="danger" onPress={() => remove(item.id)} />
            </CharacterCard>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundImage: SkyGradient },
  summary: {
    flexDirection: 'row',
    marginHorizontal: 16,
    padding: 18,
    borderRadius: 20,
    backgroundColor: Colors.text,
  },
  summaryPart: { flex: 1, gap: 4 },
  summaryLabel: { fontSize: 14, fontWeight: '600', color: Colors.white },
  summaryCount: { fontSize: 32, fontWeight: '900', color: Colors.white },
  summaryScore: { fontSize: 32, fontWeight: '900', color: Colors.goldLight },
  slots: { flexDirection: 'row', gap: 4 },
  slot: { width: 18, height: 4, borderRadius: 2, backgroundColor: '#4a5272' },
  slotFilled: { backgroundColor: Colors.goldLight },
  divider: { width: 1, marginHorizontal: 16, backgroundColor: '#3a4262' },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: Colors.text },
  list: { padding: 16, gap: 12 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 16 },
  message: { fontSize: 16, color: Colors.mutedDark, textAlign: 'center' },
});
