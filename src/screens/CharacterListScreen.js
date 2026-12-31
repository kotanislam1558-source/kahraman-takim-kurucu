import { StyleSheet, Text, View } from 'react-native';
import StatusView from '../components/StatusView';
import { useCharacters } from '../context/CharactersContext';
import { colors } from '../theme/colors';

export default function CharacterListScreen() {
  const { characters, loading, error } = useCharacters();

  if (loading || error) {
    return <StatusView error={error} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{characters.length} karakter yüklendi</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  text: { color: colors.textMuted, fontSize: 16 },
});
