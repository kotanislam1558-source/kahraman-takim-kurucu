import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';

// Takım özelliği (Context + AsyncStorage) eklenince bu ekran doldurulacak.
export default function TeamScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>Takımım</Text>
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Takımın henüz boş.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, backgroundColor: colors.background },
  title: { marginTop: 16, color: colors.text, fontSize: 28, fontWeight: 'bold' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { color: colors.textMuted, fontSize: 16 },
});
