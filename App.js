import { StatusBar } from 'expo-status-bar';
import { CharactersProvider } from './src/context/CharactersContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <CharactersProvider>
      <AppNavigator />
      <StatusBar style="light" />
    </CharactersProvider>
  );
}
