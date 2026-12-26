import { NativeTabs } from 'expo-router/native-tabs';

import { Colors } from '@/constants/Colors';

// Alt sekmeler: aktif sekme pastel sarı vurgu alır.
export default function AppTabs() {
  return (
    <NativeTabs
      backgroundColor={Colors.cream}
      indicatorColor={Colors.goldPastel}
      iconColor={{ default: Colors.mutedDark, selected: Colors.goldDark }}
      labelStyle={{ default: { color: Colors.mutedDark }, selected: { color: Colors.text } }}>
      <NativeTabs.Trigger name="home">
        <NativeTabs.Trigger.Label>Ana Sayfa</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="house.fill" md="home" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="characters">
        <NativeTabs.Trigger.Label>Kahramanlar</NativeTabs.Trigger.Label>
        {/* Miğfer ikonu hazır ikon setlerinde yok; kendi PNG'miz (template: sekme rengine boyanır) */}
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/helmet.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="team">
        <NativeTabs.Trigger.Label>Takımım</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="person.3.fill" md="groups" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
