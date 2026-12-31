import { FlatList, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CharacterCard from '../components/CharacterCard';
import StatusView from '../components/StatusView';
import { useCharacters } from '../context/CharactersContext';
import { colors } from '../theme/colors';

export default function CharacterListScreen() {
  const { characters, loading, error } = useCharacters();

  if (loading || error) {
    return <StatusView error={error} />;
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>Karakterler</Text>
      <FlatList
        data={characters}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <CharacterCard character={item} />}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  title: {
    marginTop: 16,
    marginBottom: 16,
    paddingHorizontal: 24,
    color: colors.text,
    fontSize: 28,
    fontWeight: 'bold',
  },
  list: { paddingHorizontal: 24, paddingBottom: 24, gap: 12 },
});
