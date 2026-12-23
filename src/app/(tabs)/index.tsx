import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import ActionButton from '@/components/ActionButton';
import { Colors } from '@/constants/Colors';
import { TEAM_CAPACITY, WEIGHTED_STAT } from '@/constants/teamRules';

// Karşılama ekranı: başlık, takım kuralı özeti ve listeye geçiş butonu.
export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Kahraman Takım Kurucu</Text>
        <Text style={styles.subtitle}>Kahramanlarını seç, en güçlü takımı kur.</Text>

        <View style={styles.rules}>
          <Text style={styles.rulesTitle}>Takım Kuralları</Text>
          <Text style={styles.rule}>• Takıma en fazla {TEAM_CAPACITY} kahraman eklenir.</Text>
          <Text style={styles.rule}>• Aynı kahraman iki kez eklenemez.</Text>
          <Text style={styles.rule}>
            • Takım Puanı = 4 stat toplamı + {WEIGHTED_STAT} toplamı
          </Text>
        </View>

        <ActionButton title="Takımını Kur" onPress={() => router.navigate('/characters')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.navy },
  content: { flex: 1, justifyContent: 'center', padding: 24, gap: 24 },
  title: { fontSize: 32, fontWeight: 'bold', color: Colors.gold, textAlign: 'center' },
  subtitle: { fontSize: 16, color: Colors.white, textAlign: 'center' },
  rules: { backgroundColor: Colors.navyLight, borderRadius: 12, padding: 16, gap: 6 },
  rulesTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.gold },
  rule: { fontSize: 15, color: Colors.white },
});
