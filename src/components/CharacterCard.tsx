import { useState, type ReactNode } from 'react';
import { Image, type ImageSourcePropType, Pressable, StyleSheet, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { Colors, DifficultyColors, getRoleBadge } from '@/constants/Colors';
import { getCharacterImage } from '@/constants/characterImages';
import type { Character } from '@/types/character';

type CharacterCardProps = {
  character: Character;
  onPress?: () => void; // Verilmezse kart dokunulamaz (ör. detay ekranı)
  inTeam?: boolean; // Takımdaysa "Takımda" işareti gösterilir
  large?: boolean; // Detay ekranındaki büyük görünüm
  children?: ReactNode; // Kartın altına eklenen içerik (açıklama, Çıkar butonu)
};

// Portre sırası: yerel görsel → API görseli → rol rozeti (yedek).
function getPortraitSource(character: Character): ImageSourcePropType | null {
  const local = getCharacterImage(character.id);
  if (local) return local;
  const uri = character.image?.trim();
  return uri ? { uri } : null;
}

export default function CharacterCard({
  character,
  onPress,
  inTeam = false,
  large = false,
  children,
}: CharacterCardProps) {
  const badge = getRoleBadge(character.role);
  const difficultyColor = DifficultyColors[character.difficulty] ?? Colors.muted;
  const source = getPortraitSource(character);
  // Görsel yüklenemezse rol rozetine düşülür.
  const [failedId, setFailedId] = useState<number | null>(null);
  const showImage = source !== null && failedId !== character.id;
  const portraitSize = large ? styles.portraitLarge : styles.portrait;

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${character.name}, ${character.role}, ${character.difficulty}${inTeam ? ', takımda' : ''}`}
      style={({ pressed }) => [styles.card, inTeam && styles.cardInTeam, pressed && styles.pressed]}
    >
      <View style={styles.row}>
        {showImage ? (
          <Image
            source={source}
            style={[styles.image, portraitSize]}
            onError={() => setFailedId(character.id)}
            accessibilityIgnoresInvertColors
          />
        ) : (
          <View style={[styles.badge, portraitSize, { backgroundColor: badge.color }]}>
            <SymbolView name={badge.icon} tintColor={Colors.white} size={large ? 40 : 28} />
          </View>
        )}

        <View style={styles.info}>
          <Text style={[styles.name, large && styles.nameLarge]} numberOfLines={2}>
            {character.name}
          </Text>
          <View style={styles.tags}>
            <Text style={[styles.tag, { color: badge.color, backgroundColor: `${badge.color}22` }]}>
              {character.role}
            </Text>
            <Text
              style={[styles.tag, { color: difficultyColor, backgroundColor: `${difficultyColor}22` }]}
            >
              {character.difficulty}
            </Text>
          </View>
        </View>

        {inTeam && !large && <Text style={styles.teamTag}>✓ Takımda</Text>}
      </View>

      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 12,
    gap: 12,
    borderWidth: 2,
    borderColor: Colors.white,
    boxShadow: '0 2px 8px rgba(27, 35, 64, 0.08)',
  },
  cardInTeam: { borderColor: Colors.goldLight, backgroundColor: '#fffbf0' },
  pressed: { opacity: 0.8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  portrait: { width: 64, height: 64, borderRadius: 14 },
  portraitLarge: { width: 100, height: 100, borderRadius: 20 },
  image: { backgroundColor: Colors.background },
  badge: { alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1, gap: 6 },
  name: { fontSize: 16, fontWeight: '800', color: Colors.text },
  nameLarge: { fontSize: 24 },
  tags: { flexDirection: 'row', gap: 6 },
  tag: {
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    overflow: 'hidden',
  },
  teamTag: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.goldDark,
    backgroundColor: Colors.goldPastel,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },
});
