import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import CharacterImage from './CharacterImage';
import DifficultyBadge from './DifficultyBadge';

// Listede tek bir karakteri gösterir: görsel, ad, rol ve renkli zorluk etiketi.
export default function CharacterCard({ character, onPress }) {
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
        <DifficultyBadge difficulty={character.difficulty} />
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
});
