import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import { colors } from '../theme/colors';

export default function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>KT</Text>
        </View>
        <Text style={styles.title}>Kahraman Takım Kurucu</Text>
        <Text style={styles.subtitle}>Kahramanlarını seç, takımını kur</Text>
      </View>
      <Button title="Takımını Kur" onPress={() => navigation.navigate('Main')} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 32,
    backgroundColor: colors.background,
  },
  // flex: 1 ile kalan tüm alanı kaplar, böylece buton ekranın altına itilir.
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    backgroundColor: colors.primary,
  },
  logoText: { color: colors.text, fontSize: 56, fontWeight: 'bold' },
  title: { color: colors.text, fontSize: 28, fontWeight: 'bold', textAlign: 'center' },
  subtitle: { marginTop: 12, color: colors.textMuted, fontSize: 16, textAlign: 'center' },
});
