import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import ActionButton from '@/components/ActionButton';
import CharacterCard from '@/components/CharacterCard';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors, SkyGradient } from '@/constants/Colors';
import { useCharacterData } from '@/context/CharactersContext';
import { useTeam } from '@/context/TeamContext';
import type { Character } from '@/types/character';

const ALL_ROLES = 'Tümü';

// Büyük-küçük harf duyarsız: isimde veya rolde aranan metin geçiyor mu?
function matchesSearch(character: Character, query: string) {
  const text = query.trim().toLocaleLowerCase('tr');
  return (
    character.name.toLocaleLowerCase('tr').includes(text) ||
    character.role.toLocaleLowerCase('tr').includes(text)
  );
}

function matchesRole(character: Character, role: string) {
  return role === ALL_ROLES || character.role === role;
}

// Kahraman listesi: arama ve rol filtresi birlikte (VE mantığıyla) çalışır.
export default function CharactersScreen() {
  const { characters, status, error, retry } = useCharacterData();
  const { isInTeam } = useTeam();
  const [query, setQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState(ALL_ROLES);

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

  if (status === 'empty') {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>Hiç kahraman bulunamadı.</Text>
      </View>
    );
  }

  const roles = [ALL_ROLES, ...new Set(characters.map((c) => c.role))];
  const filtered = characters.filter(
    (c) => matchesSearch(c, query) && matchesRole(c, selectedRole),
  );

  const resetFilters = () => {
    setQuery('');
    setSelectedRole(ALL_ROLES);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Kahramanlar" showBadge />

      <View style={styles.searchRow}>
        <SymbolView
          name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
          tintColor={Colors.muted}
          size={18}
        />
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={setQuery}
          placeholder="İsim veya rol ara..."
          placeholderTextColor={Colors.muted}
          autoCorrect={false}
          autoCapitalize="none"
        />
        {query.length > 0 && (
          <Pressable
            onPress={() => setQuery('')}
            accessibilityRole="button"
            accessibilityLabel="Aramayı temizle"
            style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}
          >
            <Text style={styles.clearText}>✕</Text>
          </Pressable>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.roleScroll}
        contentContainerStyle={styles.roleRow}
      >
        {roles.map((role) => {
          const selected = role === selectedRole;
          return (
            <Pressable
              key={role}
              onPress={() => setSelectedRole(role)}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              style={({ pressed }) => [
                styles.roleButton,
                selected && styles.roleButtonSelected,
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.roleText, selected && styles.roleTextSelected]}>{role}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <CharacterCard
            character={item}
            inTeam={isInTeam(item.id)}
            onPress={() => router.push(`/character/${item.id}`)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyResult}>
            <Text style={styles.message}>Aramana veya filtrene uyan kahraman yok.</Text>
            <ActionButton title="Filtreleri Sıfırla" variant="secondary" onPress={resetFilters} />
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundImage: SkyGradient },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 16,
    marginBottom: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.cream,
  },
  input: { flex: 1, paddingVertical: 12, fontSize: 15, color: Colors.text },
  clearButton: { padding: 6 },
  clearText: { fontSize: 16, color: Colors.mutedDark },
  // flexShrink: 0 → altındaki FlatList bu satırı sıkıştırıp butonları kesmesin.
  roleScroll: { flexGrow: 0, flexShrink: 0 },
  roleRow: { paddingHorizontal: 16, paddingVertical: 2, gap: 6, alignItems: 'center' },
  roleButton: {
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.cream,
  },
  roleButtonSelected: { backgroundColor: Colors.text, borderColor: Colors.text },
  roleText: { fontSize: 13, fontWeight: '600', color: Colors.text },
  roleTextSelected: { color: Colors.white, fontWeight: '800' },
  pressed: { opacity: 0.7 },
  list: { padding: 16, gap: 12 },
  emptyResult: { alignItems: 'center', gap: 16, paddingTop: 32 },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 16,
    backgroundImage: SkyGradient,
  },
  message: { fontSize: 16, color: Colors.mutedDark, textAlign: 'center' },
});
