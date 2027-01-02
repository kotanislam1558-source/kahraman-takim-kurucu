import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CharacterCard from '../components/CharacterCard';
import StatusView from '../components/StatusView';
import { useCharacters } from '../context/CharactersContext';
import { useTeam } from '../context/TeamContext';
import { colors } from '../theme/colors';
import { calculateScore, TEAM_CAPACITY, WEIGHTED_STAT } from '../utils/teamRules';

export default function TeamScreen() {
  const { characters, loading, error } = useCharacters();
  const { teamIds, removeFromTeam } = useTeam();

  if (loading || error) {
    return <StatusView error={error} />;
  }

  // Context'te sadece id'ler var; karakterlerin kendisi çekilen veriden bulunur.
  const team = characters.filter((character) => teamIds.includes(character.id));
  const { statTotal, bonus, total } = calculateScore(team);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Takımım</Text>
        <Text style={styles.count}>
          {team.length}/{TEAM_CAPACITY}
        </Text>
      </View>

      {team.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            Takımın henüz boş. Karakterler sekmesinden kahraman ekleyebilirsin.
          </Text>
        </View>
      ) : (
        <>
          <View style={styles.scoreBox}>
            <Text style={styles.scoreLabel}>Takım Puanı</Text>
            <Text style={styles.score}>{total}</Text>
            <Text style={styles.scoreDetail}>
              {statTotal} stat + {bonus} {WEIGHTED_STAT} bonusu
            </Text>
          </View>
          <FlatList
            data={team}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <CharacterCard character={item} onRemove={() => removeFromTeam(item.id)} />
            )}
            contentContainerStyle={styles.list}
          />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginVertical: 16,
    paddingHorizontal: 24,
  },
  title: { color: colors.text, fontSize: 28, fontWeight: 'bold' },
  count: { color: colors.textMuted, fontSize: 16, fontWeight: 'bold' },
  scoreBox: {
    alignItems: 'center',
    marginHorizontal: 24,
    marginBottom: 20,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: colors.primary,
  },
  scoreLabel: { color: colors.text, fontSize: 14 },
  score: { color: colors.text, fontSize: 40, fontWeight: 'bold' },
  scoreDetail: { color: colors.text, fontSize: 13 },
  list: { paddingHorizontal: 24, paddingBottom: 24, gap: 12 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emptyText: { color: colors.textMuted, fontSize: 16, lineHeight: 24, textAlign: 'center' },
});
