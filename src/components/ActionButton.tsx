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
      <Text style={[styles.text, variant === 'secondary' && styles.secondaryText]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  primary: { backgroundColor: Colors.gold },
  secondary: { backgroundColor: Colors.white, borderWidth: 1, borderColor: Colors.navy },
  danger: { backgroundColor: Colors.danger },
  pressed: { opacity: 0.7 },
  disabled: { opacity: 0.4 },
  text: { color: Colors.white, fontSize: 16, fontWeight: 'bold' },
  secondaryText: { color: Colors.navy },
});
