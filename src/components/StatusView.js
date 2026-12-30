import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

// Veri beklenirken "Yükleniyor", sorun çıkınca hata mesajı gösterir.
export default function StatusView({ error }) {
  return (
    <View style={styles.container}>
      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : (
        <>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loading}>Yükleniyor...</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
    backgroundColor: colors.background,
  },
  loading: { color: colors.textMuted, fontSize: 16 },
  error: { color: colors.danger, fontSize: 16, textAlign: 'center' },
});
