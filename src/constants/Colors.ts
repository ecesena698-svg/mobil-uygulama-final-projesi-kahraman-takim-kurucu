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
};

// Zorluk etiketlerinin renkleri (API'deki değerler).
export const DifficultyColors: Record<string, string> = {
  Kolay: '#22a06b',
  Orta: '#e2a400',
  Zor: '#f76b15',
  'Çok Zor': '#e5484d',
};

// NOT: Karakter portresi yerine rol rozeti (ikon + renk) kullanılacak.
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
  Suikastçı: { icon: { ios: 'eye.slash.fill', android: 'visibility_off', web: 'visibility_off' }, color: '#1f2937' },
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
