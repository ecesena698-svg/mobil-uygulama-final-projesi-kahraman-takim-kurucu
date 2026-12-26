import { StyleSheet, View, type DimensionValue } from 'react-native';

type CloudProps = { top: DimensionValue; left: DimensionValue; size: number };

// Tek bulut: iki yuvarlak "kabarık" kısım + altta yassı bir taban.
function Cloud({ top, left, size }: CloudProps) {
  return (
    <View style={[styles.cloud, { top, left, width: size, height: size * 0.6 }]}>
      <View style={[styles.puff, { width: size * 0.5, height: size * 0.5, left: size * 0.1, top: size * 0.1 }]} />
      <View style={[styles.puff, { width: size * 0.6, height: size * 0.6, left: size * 0.35, top: 0 }]} />
      <View style={[styles.puff, { height: size * 0.3, width: size, left: 0, top: size * 0.3 }]} />
    </View>
  );
}

// Ekranın arkasındaki yarı saydam bulutlar. Dokunmaları engellemez.
export default function Clouds() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Cloud top="6%" left="-8%" size={150} />
      <Cloud top="14%" left="68%" size={120} />
      <Cloud top="46%" left="-12%" size={130} />
      <Cloud top="58%" left="72%" size={140} />
      <Cloud top="80%" left="20%" size={170} />
    </View>
  );
}

const styles = StyleSheet.create({
  cloud: { position: 'absolute', opacity: 0.7 },
  puff: { position: 'absolute', borderRadius: 999, backgroundColor: '#ffffff' },
});
