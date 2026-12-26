import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import ActionButton from '@/components/ActionButton';
import Clouds from '@/components/Clouds';
import { Colors, SkyGradient } from '@/constants/Colors';
import { badgeShield } from '@/constants/characterImages';

// Karşılama ekranı: başlık, kalkan rozeti ve BAŞLA butonu.
export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Clouds />
      <View style={styles.titleBox}>
        <Text style={styles.title}>Kahraman</Text>
        <Text style={styles.subtitle}>Takım Kurucu</Text>
      </View>

      <Image source={badgeShield} style={styles.badge} accessibilityLabel="Kahraman rozeti" />

      <View style={styles.footer}>
        <ActionButton title="BAŞLA" onPress={() => router.push('/home')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 24,
    backgroundImage: SkyGradient,
  },
  titleBox: { alignItems: 'center' },
  title: { fontSize: 48, fontWeight: '900', color: Colors.text },
  subtitle: { fontSize: 30, fontWeight: '800', color: Colors.text },
  badge: { width: 220, height: 220 },
  footer: { alignSelf: 'stretch', paddingHorizontal: 24 },
});
