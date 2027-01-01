import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { colors } from '../theme/colors';

// Yatay kaydırılan rol butonları. Seçili olan mor görünür.
export default function RoleFilter({ roles, selectedRole, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      style={styles.scroll}
      contentContainerStyle={styles.content}
    >
      {roles.map((role) => (
        <Pressable
          key={role}
          onPress={() => onSelect(role)}
          accessibilityRole="button"
          accessibilityState={{ selected: role === selectedRole }}
          style={[styles.button, role === selectedRole && styles.selected]}
        >
          <Text style={styles.text}>{role}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // flexGrow: 0 olmazsa ScrollView dikeyde de büyür ve listeyi aşağı iter.
  scroll: { flexGrow: 0, flexShrink: 0, marginTop: 16, marginBottom: 20 },
  content: { paddingHorizontal: 24, gap: 8 },
  button: {
    height: 36,
    paddingHorizontal: 18,
    borderRadius: 18,
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  selected: { backgroundColor: colors.primary },
  text: { color: colors.text, fontSize: 14 },
});
