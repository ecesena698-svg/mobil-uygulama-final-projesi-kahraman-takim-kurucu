import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import ActionButton from '@/components/ActionButton';
import CharacterCard from '@/components/CharacterCard';
import { Colors } from '@/constants/Colors';
import { useCharacterData } from '@/context/CharactersContext';
import { useTeam } from '@/context/TeamContext';

// Kahraman listesi: API verisi FlatList ile kart kart gösterilir.
export default function CharactersScreen() {
  const { characters, status, error, retry } = useCharacterData();
  const { isInTeam } = useTeam();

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

  if (status === 'empty') {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>Hiç kahraman bulunamadı.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={characters}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <CharacterCard
            character={item}
            inTeam={isInTeam(item.id)}
            onPress={() => router.push(`/character/${item.id}`)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  list: { padding: 16, gap: 12 },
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
