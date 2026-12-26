import type { ReactNode } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import ActionButton from '@/components/ActionButton';
import Clouds from '@/components/Clouds';
import ScreenHeader from '@/components/ScreenHeader';
import { Colors, SkyGradient } from '@/constants/Colors';
import { badgeShield } from '@/constants/characterImages';
import { TEAM_CAPACITY, WEIGHTED_STAT } from '@/constants/teamRules';

function RuleRow({ icon, children }: { icon: SymbolViewProps['name']; children: ReactNode }) {
  return (
    <View style={styles.ruleRow}>
      <View style={styles.ruleIcon}>
        <SymbolView name={icon} tintColor={Colors.goldDark} size={18} />
      </View>
      <Text style={styles.ruleText}>{children}</Text>
    </View>
  );
}

// Bilgilendirme ekranı: takım kuralları ve kahramanlara geçiş.
export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Clouds />
      {/* navigate: Stack'te karşılama ekranı varsa ona geri döner */}
      <ScreenHeader onBack={() => router.navigate('/')} />
      <ScrollView contentContainerStyle={styles.content}>
        <Image source={badgeShield} style={styles.badge} />
        <Text style={styles.title}>Takım Kurma</Text>
        <Text style={styles.subtitle}>Takımını seç, en güçlü takımı kur.</Text>

        <View style={styles.rulesCard}>
          <Text style={styles.rulesTitle}>Takım Kuralları</Text>
          <RuleRow icon={{ ios: 'person.2', android: 'groups', web: 'groups' }}>
            Takıma en fazla <Text style={styles.bold}>{TEAM_CAPACITY} kahraman</Text> eklenir.
          </RuleRow>
          <RuleRow icon={{ ios: 'square.on.square', android: 'content_copy', web: 'content_copy' }}>
            Aynı kahraman <Text style={styles.bold}>iki kez</Text> eklenemez.
          </RuleRow>
          <RuleRow icon={{ ios: 'star', android: 'star', web: 'star' }}>
            <Text style={styles.bold}>Takım Puanı</Text> = 4 stat toplamı + {WEIGHTED_STAT} toplamı
          </RuleRow>
        </View>

        <ActionButton title="Takımını Kur" onPress={() => router.navigate('/characters')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundImage: SkyGradient },
  content: { padding: 24, paddingTop: 0, gap: 16 },
  badge: { width: 96, height: 96, alignSelf: 'center' },
  title: { fontSize: 34, fontWeight: '900', color: Colors.text, textAlign: 'center' },
  subtitle: { fontSize: 15, fontWeight: '600', color: Colors.mutedDark, textAlign: 'center' },
  rulesCard: {
    backgroundColor: Colors.cream,
    borderRadius: 20,
    padding: 16,
    gap: 4,
    marginVertical: 8,
    boxShadow: '0 2px 8px rgba(27, 35, 64, 0.08)',
  },
  rulesTitle: { fontSize: 20, fontWeight: '800', color: Colors.text, marginBottom: 8 },
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  ruleIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.goldPastel,
  },
  ruleText: { flex: 1, fontSize: 15, color: Colors.text },
  bold: { fontWeight: '800' },
});
