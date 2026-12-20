import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { Colors, DifficultyColors, getRoleBadge } from '@/constants/Colors';
import type { Character } from '@/types/character';

type CharacterCardProps = {
  character: Character;
  onPress: () => void;
  inTeam?: boolean; // Takımdaysa "Takımda" işareti gösterilir
  showImage?: boolean; // false ise her zaman rol rozeti gösterilir
};

// Görsel varsa API'deki image gösterilir; yoksa, boşsa veya yüklenemezse
// rol rozetine (ikon + renk) düşülür.
export default function CharacterCard({
  character,
  onPress,
  inTeam = false,
  showImage = true,
}: CharacterCardProps) {
  const badge = getRoleBadge(character.role);
  const difficultyColor = DifficultyColors[character.difficulty] ?? Colors.muted;

  // Yüklenemeyen görselin adresini tutarız; kart başka karakterle
  // yeniden kullanılırsa yeni adres tekrar denenir.
  const [failedUri, setFailedUri] = useState<string | null>(null);
  const imageUri = character.image?.trim();
  const canShowImage = showImage && !!imageUri && imageUri !== failedUri;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${character.name}, ${character.role}, ${character.difficulty}${inTeam ? ', takımda' : ''}`}
      style={({ pressed }) => [styles.card, inTeam && styles.cardInTeam, pressed && styles.pressed]}
    >
      {canShowImage ? (
        <Image
          source={{ uri: imageUri }}
          style={[styles.image, { borderColor: badge.color }]}
          onError={() => setFailedUri(imageUri)}
          accessibilityIgnoresInvertColors
        />
      ) : (
        <View style={[styles.badge, { backgroundColor: badge.color }]}>
          <SymbolView name={badge.icon} tintColor={Colors.white} size={28} />
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {character.name}
        </Text>
        <Text style={[styles.role, { color: badge.color }]}>{character.role}</Text>
        <View style={[styles.difficulty, { backgroundColor: difficultyColor }]}>
          <Text style={styles.difficultyText}>{character.difficulty}</Text>
        </View>
      </View>

      {inTeam && (
        <View style={styles.teamTag}>
          <Text style={styles.teamTagText}>Takımda</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    gap: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  cardInTeam: { borderColor: Colors.gold },
  pressed: { opacity: 0.7 },
  badge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    backgroundColor: Colors.background,
  },
  info: { flex: 1, gap: 4 },
  name: { fontSize: 16, fontWeight: 'bold', color: Colors.navy },
  role: { fontSize: 14, fontWeight: '600' },
  difficulty: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  difficultyText: { fontSize: 12, fontWeight: 'bold', color: Colors.white },
  teamTag: {
    backgroundColor: Colors.gold,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  teamTagText: { fontSize: 12, fontWeight: 'bold', color: Colors.navy },
});
