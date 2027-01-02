import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import CharacterImage from './CharacterImage';
import DifficultyBadge from './DifficultyBadge';

// Tek bir karakteri gösterir: görsel, ad, rol ve renkli zorluk etiketi.
// inTeam true ise "✓ Takımda" işareti de görünür.
export default function CharacterCard({ character, inTeam = false, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <CharacterImage character={character} style={styles.image} initialSize={32} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {character.name}
        </Text>
        <Text style={styles.role}>{character.role}</Text>
        <View style={styles.bottomRow}>
          <DifficultyBadge difficulty={character.difficulty} />
          {inTeam && <Text style={styles.inTeam}>✓ Takımda</Text>}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: colors.surface,
  },
  pressed: { opacity: 0.8 },
  image: { width: 72, height: 72, borderRadius: 8 },
  info: { flex: 1, gap: 4 },
  name: { color: colors.text, fontSize: 16, fontWeight: 'bold' },
  role: { color: colors.textMuted, fontSize: 14 },
  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  inTeam: { color: colors.success, fontSize: 12, fontWeight: 'bold' },
});
