import type { SymbolViewProps } from 'expo-symbols';

// Uygulamadaki tüm renkler tek yerde, adlandırılarak tutulur.
export const Colors = {
  navy: '#14213d',
  navyLight: '#1c2b45',
  gold: '#e2a400',
  blue: '#2f6fed',
  background: '#f4f6fb',
  white: '#ffffff',
  muted: '#6b7280',
  mutedDark: '#4a5568',
  danger: '#e5484d',
  success: '#22a06b',
  // Figma tasarımı
  text: '#1b2340',
  sky: '#a9dcf5',
  cream: '#fdf8ec',
  goldLight: '#ffd76a',
  goldDark: '#d99a1e',
  goldPastel: '#fff1c7',
  dangerPastel: '#fde8e8',
  border: '#e8e2d0',
};

// Ekran zemini: gökyüzü mavisinden açık kreme yumuşak geçiş.
export const SkyGradient = `linear-gradient(180deg, ${Colors.sky} 0%, ${Colors.cream} 100%)`;

// Stat barlarının renkleri.
export const StatColors: Record<string, string> = {
  power: '#e8a13a',
  defense: '#4a7bd0',
  magic: '#9b7ed9',
  speed: '#5fae8f',
};

// Zorluk etiketlerinin renkleri (API'deki değerler).
export const DifficultyColors: Record<string, string> = {
  Kolay: '#22a06b',
  Orta: '#e2a400',
  Zor: '#f76b15',
  'Çok Zor': '#e5484d',
};

// Rol rozeti: portre bulunamazsa yedek olarak (ikon + renk) gösterilir.
// İkonlar expo-symbols (SymbolView) ile çizilir: iOS'ta SF Symbols,
// Android ve web'de Material Symbols adları kullanılır.
type RoleBadge = {
  icon: SymbolViewProps['name'];
  color: string;
};

export const RoleBadges: Record<string, RoleBadge> = {
  // iOS SF Symbols'te kılıç ikonu yok; en yakını 'figure.fencing'.
  Savaşçı: { icon: { ios: 'figure.fencing', android: 'swords', web: 'swords' }, color: '#e5484d' },
  Büyücü: { icon: { ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' }, color: '#8e4ec6' },
  Destek: { icon: { ios: 'shield.fill', android: 'shield', web: 'shield' }, color: '#22a06b' },
  Tank: { icon: { ios: 'building.columns.fill', android: 'fort', web: 'fort' }, color: '#2f6fed' },
  Suikastçı: { icon: { ios: 'eye.slash.fill', android: 'visibility_off', web: 'visibility_off' }, color: '#6e56cf' },
  Dövüşçü: { icon: { ios: 'figure.boxing', android: 'sports_mma', web: 'sports_mma' }, color: '#f76b15' },
};

// Eşlemede olmayan roller için varsayılan rozet.
export const DefaultRoleBadge: RoleBadge = {
  icon: { ios: 'person.fill', android: 'person', web: 'person' },
  color: Colors.muted,
};

export function getRoleBadge(role: string): RoleBadge {
  return RoleBadges[role] ?? DefaultRoleBadge;
}
