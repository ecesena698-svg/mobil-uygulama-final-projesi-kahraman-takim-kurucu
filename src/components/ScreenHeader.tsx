import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { Colors } from '@/constants/Colors';
import { badgeShield } from '@/constants/characterImages';

type ScreenHeaderProps = {
  title?: string;
  onBack?: () => void; // Verilirse solda geri butonu çıkar
  showBadge?: boolean; // Sağ üstte kalkan rozeti
};

// Ekranların üst kısmı: geri butonu, başlık ve rozet.
export default function ScreenHeader({ title, onBack, showBadge = false }: ScreenHeaderProps) {
  return (
    <View style={styles.header}>
      {onBack && (
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel="Geri"
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        >
          <SymbolView
            name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }}
            tintColor={Colors.text}
            size={20}
          />
        </Pressable>
      )}
      {title && <Text style={[styles.title, onBack && styles.titleSmall]}>{title}</Text>}
      {showBadge && <Image source={badgeShield} style={styles.badge} />}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  pressed: { opacity: 0.7 },
  title: { flex: 1, fontSize: 32, fontWeight: '900', color: Colors.text },
  titleSmall: { fontSize: 22, fontWeight: '800' },
  badge: { width: 44, height: 44 },
});
