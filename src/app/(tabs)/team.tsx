import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import ActionButton from '@/components/ActionButton';
import CharacterCard from '@/components/CharacterCard';
import { Colors } from '@/constants/Colors';
import { TEAM_CAPACITY } from '@/constants/teamRules';
import { useTeam } from '@/context/TeamContext';

// Takımım: takımdaki kahramanlar, Çıkar butonları ve takım puanı.
export default function TeamScreen() {
  const { team, score, remove } = useTeam();

  if (team.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>Takımın henüz boş. Kahramanlardan seçerek başla.</Text>
        <ActionButton title="Kahramanlara Git" onPress={() => router.navigate('/characters')} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          Takım: {team.length}/{TEAM_CAPACITY}
        </Text>
        <Text style={styles.summaryText}>Takım Puanı: {score}</Text>
      </View>

      <FlatList
        data={team}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <CharacterCard
              character={item}
              inTeam
              onPress={() => router.push(`/character/${item.id}`)}
            />
            <ActionButton title="Çıkar" variant="danger" onPress={() => remove(item.id)} />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 16,
    marginBottom: 0,
    padding: 16,
    borderRadius: 12,
    backgroundColor: Colors.navy,
  },
  summaryText: { fontSize: 16, fontWeight: 'bold', color: Colors.gold },
  list: { padding: 16, gap: 16 },
  item: { gap: 8 },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 16,
    backgroundColor: Colors.background,
  },
  message: { fontSize: 16, color: Colors.mutedDark, textAlign: 'center' },
});
