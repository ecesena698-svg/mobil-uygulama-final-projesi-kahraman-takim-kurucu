import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/Colors';

type StatBarProps = {
  label: string;
  value: number;
  max?: number; // Statlar 0–100 arası
  color?: string;
  highlighted?: boolean; // Ağırlıklı stat (WEIGHTED_STAT) ise true
};

export default function StatBar({
  label,
  value,
  max = 100,
  color = Colors.blue,
  highlighted = false,
}: StatBarProps) {
  // Doluluk oranı: değer / max, 0–100 arasına sınırlanır.
  const percent = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <View
      style={[styles.container, highlighted && styles.highlighted]}
      accessibilityLabel={`${label}: ${value}`}
    >
      <View style={styles.row}>
        <Text style={[styles.label, highlighted && styles.highlightedText]}>
          {highlighted ? `${label} ★` : label}
        </Text>
        <Text style={styles.value}>{value}</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${percent}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 6, paddingHorizontal: 8, borderRadius: 8 },
  highlighted: { borderWidth: 1, borderColor: Colors.gold },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  label: { fontSize: 14, color: Colors.mutedDark, textTransform: 'capitalize' },
  highlightedText: { color: Colors.gold, fontWeight: 'bold' },
  value: { fontSize: 14, fontWeight: 'bold', color: Colors.navy },
  track: { height: 8, borderRadius: 4, backgroundColor: Colors.background, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 4 },
});
