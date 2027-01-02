import { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CharacterCard from '../components/CharacterCard';
import RoleFilter from '../components/RoleFilter';
import StatusView from '../components/StatusView';
import { useCharacters } from '../context/CharactersContext';
import { useTeam } from '../context/TeamContext';
import { colors } from '../theme/colors';

const ALL_ROLES = 'Tümü';

// Büyük/küçük harf ve Türkçe İ/ı farkı aramayı bozmasın ("ignis", "İgnis" -> Ignis).
function normalize(text) {
  return text.replace(/[İIı]/g, 'i').toLowerCase();
}

export default function CharacterListScreen({ navigation }) {
  const { characters, loading, error } = useCharacters();
  const { isInTeam } = useTeam();
  const [search, setSearch] = useState('');
  const [selectedRole, setSelectedRole] = useState(ALL_ROLES);

  if (loading || error) {
    return <StatusView error={error} />;
  }

  // Roller elle yazılmaz, veriden çıkarılır. Set aynı rolün tekrarını siler.
  const roles = [ALL_ROLES, ...new Set(characters.map((character) => character.role))];

  // Karakterin görünmesi için iki şartın da sağlanması gerekir.
  const filteredCharacters = characters.filter((character) => {
    const matchesSearch = normalize(character.name).includes(normalize(search.trim()));
    const matchesRole = selectedRole === ALL_ROLES || character.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>Karakterler</Text>
      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Karakter ara..."
        placeholderTextColor={colors.textMuted}
        autoCorrect={false}
        style={styles.search}
      />
      <RoleFilter roles={roles} selectedRole={selectedRole} onSelect={setSelectedRole} />
      <FlatList
        data={filteredCharacters}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <CharacterCard
            character={item}
            inTeam={isInTeam(item.id)}
            onPress={() => navigation.navigate('Detail', { id: item.id })}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Aramana uygun karakter bulunamadı.</Text>}
        keyboardShouldPersistTaps="handled"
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
  search: {
    height: 48,
    marginHorizontal: 24,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: colors.surface,
    color: colors.text,
    fontSize: 16,
  },
  list: { paddingHorizontal: 24, paddingBottom: 24, gap: 12 },
  empty: { marginTop: 40, color: colors.textMuted, fontSize: 16, textAlign: 'center' },
});
