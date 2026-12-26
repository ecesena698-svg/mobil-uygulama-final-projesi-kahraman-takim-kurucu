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
  container: { paddingVertical: 8, paddingHorizontal: 10, borderRadius: 10 },
  highlighted: {
    borderWidth: 1,
    borderColor: Colors.goldLight,
    backgroundColor: Colors.goldPastel,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  label: { fontSize: 15, fontWeight: '700', color: Colors.text, textTransform: 'capitalize' },
  highlightedText: { color: Colors.goldDark },
  value: { fontSize: 15, fontWeight: '800', color: Colors.text },
  track: { height: 6, borderRadius: 3, backgroundColor: '#ece8dd', overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 3 },
});
