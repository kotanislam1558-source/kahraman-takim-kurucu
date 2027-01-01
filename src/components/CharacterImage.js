import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

// Karakterin görseli. Boyutu style ile, baş harfin büyüklüğü initialSize ile verilir.
export default function CharacterImage({ character, style, initialSize }) {
  // API'deki bazı görsel linkleri çalışmıyor; o zaman ismin baş harfi gösterilir.
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <View style={[styles.background, styles.placeholder, style]}>
        <Text style={[styles.initial, { fontSize: initialSize }]}>{character.name[0]}</Text>
      </View>
    );
  }

  return (
    <Image
      source={{ uri: character.image }}
      style={[styles.background, style]}
      onError={() => setImageFailed(true)}
    />
  );
}

const styles = StyleSheet.create({
  background: { backgroundColor: colors.border },
  placeholder: { alignItems: 'center', justifyContent: 'center' },
  initial: { color: colors.primary, fontWeight: 'bold' },
});
