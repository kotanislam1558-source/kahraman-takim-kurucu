import Feather from '@expo/vector-icons/Feather';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CharacterImage from '../components/CharacterImage';
import DifficultyBadge from '../components/DifficultyBadge';
import StatBar from '../components/StatBar';
import { useCharacters } from '../context/CharactersContext';
import { colors } from '../theme/colors';

export default function CharacterDetailScreen({ route, navigation }) {
  // Listeden sadece id gelir; karakter daha önce çekilen veride bulunur, yeni istek atılmaz.
  const { id } = route.params;
  const { characters } = useCharacters();
  const character = characters.find((item) => item.id === id);
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 + insets.bottom }}>
        <CharacterImage character={character} style={styles.image} initialSize={110} />
        <View style={styles.content}>
          <Text style={styles.name}>{character.name}</Text>
          <View style={styles.roleRow}>
            <Text style={styles.role}>{character.role}</Text>
            <DifficultyBadge difficulty={character.difficulty} />
          </View>
          <Text style={styles.description}>{character.description}</Text>

          <Text style={styles.sectionTitle}>Statlar</Text>
          <View style={styles.stats}>
            {Object.entries(character.stats).map(([name, value]) => (
              <StatBar key={name} name={name} value={value} />
            ))}
          </View>
        </View>
      </ScrollView>

      <Pressable
        onPress={() => navigation.goBack()}
        accessibilityRole="button"
        accessibilityLabel="Geri"
        style={[styles.back, { top: insets.top + 12 }]}
      >
        <Feather name="chevron-left" color={colors.text} size={26} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  image: { width: '100%', height: 300 },
  content: { padding: 24 },
  name: { color: colors.text, fontSize: 26, fontWeight: 'bold' },
  roleRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 8 },
  role: { color: colors.textMuted, fontSize: 16 },
  description: { marginTop: 20, color: colors.textMuted, fontSize: 15, lineHeight: 22 },
  sectionTitle: { marginTop: 32, color: colors.text, fontSize: 20, fontWeight: 'bold' },
  stats: { marginTop: 16, gap: 16 },
  // Görselin üzerinde durması için normal akıştan çıkarılır.
  back: {
    position: 'absolute',
    left: 24,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
