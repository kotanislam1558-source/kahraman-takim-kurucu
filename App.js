import { StatusBar } from 'expo-status-bar';
import { CharactersProvider } from './src/context/CharactersContext';
import { TeamProvider } from './src/context/TeamContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <CharactersProvider>
      <TeamProvider>
        <AppNavigator />
        <StatusBar style="light" />
      </TeamProvider>
    </CharactersProvider>
  );
}
