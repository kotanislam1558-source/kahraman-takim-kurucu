import { StyleSheet, Text, View } from 'react-native';
import { colors, difficultyColors } from '../theme/colors';

// Renkli zorluk etiketi. Rengi difficultyColors içinden gelir.
export default function DifficultyBadge({ difficulty }) {
  return (
    <View style={[styles.badge, { backgroundColor: difficultyColors[difficulty] }]}>
      <Text style={styles.text}>{difficulty}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  text: { color: colors.background, fontSize: 12, fontWeight: 'bold' },
});
