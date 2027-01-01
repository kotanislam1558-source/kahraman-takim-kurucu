import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CharacterDetailScreen from '../screens/CharacterDetailScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import { colors } from '../theme/colors';
import MainTabs from './MainTabs';

const Stack = createNativeStackNavigator();

// Ekran geçişlerinde beyaz parlama olmasın diye navigasyonun zemini de koyu.
const navigationTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: colors.background },
};

// Stack: ekranlar üst üste açılır. Karşılama -> Ana sekmeler -> Karakter detayı
export default function AppNavigator() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="Detail" component={CharacterDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
