import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { colors, difficultyColors } from '../theme/colors';

// Listede tek bir karakteri gösterir: görsel, ad, rol ve renkli zorluk etiketi.
export default function CharacterCard({ character }) {
  // API'deki bazı görsel linkleri çalışmıyor; o zaman ismin baş harfi gösterilir.
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      {imageFailed ? (
        <View style={[styles.image, styles.placeholder]}>
          <Text style={styles.initial}>{character.name[0]}</Text>
        </View>
      ) : (
        <Image
          source={{ uri: character.image }}
          style={styles.image}
          onError={() => setImageFailed(true)}
        />
      )}

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {character.name}
        </Text>
        <Text style={styles.role}>{character.role}</Text>
        <View style={[styles.badge, { backgroundColor: difficultyColors[character.difficulty] }]}>
          <Text style={styles.badgeText}>{character.difficulty}</Text>
        </View>
      </View>
    </View>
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
  image: { width: 72, height: 72, borderRadius: 8, backgroundColor: colors.border },
  placeholder: { alignItems: 'center', justifyContent: 'center' },
  initial: { color: colors.primary, fontSize: 32, fontWeight: 'bold' },
  info: { flex: 1, gap: 4 },
  name: { color: colors.text, fontSize: 16, fontWeight: 'bold' },
  role: { color: colors.textMuted, fontSize: 14 },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: { color: colors.background, fontSize: 12, fontWeight: 'bold' },
});
