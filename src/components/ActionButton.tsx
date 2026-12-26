import { Pressable, StyleSheet, Text } from 'react-native';
import { Colors } from '@/constants/Colors';

type ActionButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
};

export default function ActionButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
}: ActionButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={[styles.text, variant === 'danger' && styles.dangerText]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  // Altın, alt kenarı koyu: 3D hissi verir.
  primary: {
    backgroundImage: `linear-gradient(180deg, ${Colors.goldLight} 0%, ${Colors.gold} 100%)`,
    borderBottomWidth: 4,
    borderBottomColor: Colors.goldDark,
  },
  secondary: { backgroundColor: Colors.white, borderWidth: 1, borderColor: Colors.border },
  danger: { backgroundColor: Colors.dangerPastel, borderWidth: 1, borderColor: '#f5c2c2' },
  pressed: { opacity: 0.8, transform: [{ translateY: 2 }] },
  disabled: { opacity: 0.4 },
  text: { color: Colors.text, fontSize: 17, fontWeight: '800' },
  dangerText: { color: Colors.danger },
});
