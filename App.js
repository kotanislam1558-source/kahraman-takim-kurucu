import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import StatusView from './src/components/StatusView';
import { CharactersProvider, useCharacters } from './src/context/CharactersContext';
import { colors } from './src/theme/colors';

// Geçici ekran: verinin geldiğini gösterir, navigasyon eklenince yerini gerçek ekranlar alacak.
function Home() {
  const { characters, loading, error } = useCharacters();

  if (loading || error) {
    return <StatusView error={error} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kahraman Takım Kurucu</Text>
      <Text style={styles.subtitle}>{characters.length} karakter yüklendi</Text>
    </View>
  );
}

export default function App() {
  return (
    <CharactersProvider>
      <Home />
      <StatusBar style="light" />
    </CharactersProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.background,
  },
  title: { color: colors.text, fontSize: 24, fontWeight: 'bold' },
  subtitle: { color: colors.textMuted, fontSize: 16 },
});
