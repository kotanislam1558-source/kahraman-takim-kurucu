import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kahraman Takım Kurucu</Text>
      <Pressable onPress={() => navigation.navigate('Main')}>
        <Text style={styles.link}>Takımını Kur</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    backgroundColor: colors.background,
  },
  title: { color: colors.text, fontSize: 28, fontWeight: 'bold' },
  link: { color: colors.primary, fontSize: 18, fontWeight: 'bold' },
});
