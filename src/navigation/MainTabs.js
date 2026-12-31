import Feather from '@expo/vector-icons/Feather';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CharacterListScreen from '../screens/CharacterListScreen';
import TeamScreen from '../screens/TeamScreen';
import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator();

// Tab: alttaki sekmelerle iki ekran arasında geçiş yapılır.
export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontSize: 12, fontWeight: 'bold' },
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
      }}
    >
      <Tab.Screen
        name="Characters"
        component={CharacterListScreen}
        options={{
          title: 'Karakterler',
          tabBarIcon: ({ color, size }) => <Feather name="menu" color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Team"
        component={TeamScreen}
        options={{
          title: 'Takımım',
          tabBarIcon: ({ color, size }) => <Feather name="shield" color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  );
}
