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
        <NativeTabs.Trigger.Icon sf="square.stack.3d.up.fill" md="layers" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="team">
        <NativeTabs.Trigger.Label>Takımım</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="person.3.fill" md="groups" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
