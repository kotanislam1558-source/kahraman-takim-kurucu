import { StyleSheet, Text, View } from 'react-native';
import { colors, statColors } from '../theme/colors';

// Tek bir statı gösterir. Statlar 0-100 arası olduğu için değer doğrudan yüzde genişlik olur.
export default function StatBar({ name, value }) {
  return (
    <View style={styles.container}>
      <View style={styles.labels}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${value}%`, backgroundColor: statColors[name] }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 8 },
  labels: { flexDirection: 'row', justifyContent: 'space-between' },
  name: { color: colors.text, fontSize: 14 },
  value: { color: colors.text, fontSize: 14, fontWeight: 'bold' },
  track: { height: 10, borderRadius: 5, backgroundColor: colors.border, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 5 },
});
