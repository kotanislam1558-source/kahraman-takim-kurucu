import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../theme/colors';

// Uygulamanın ana butonu. color ile rengi değişir, disabled ise soluk ve basılamaz olur.
export default function Button({ title, onPress, color = colors.primary, disabled = false }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: color },
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.4 },
  title: { color: colors.text, fontSize: 18, fontWeight: 'bold' },
});
