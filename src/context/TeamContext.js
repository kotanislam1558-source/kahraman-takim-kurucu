import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';
import { TEAM_CAPACITY } from '../utils/teamRules';

// Takımın telefondaki kayıt adı (AsyncStorage anahtarı)
const STORAGE_KEY = 'team';

const TeamContext = createContext(null);

// Takımı tüm ekranlarla paylaşır. Karakterin tamamı değil sadece id'si tutulur.
export function TeamProvider({ children }) {
  const [teamIds, setTeamIds] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Uygulama açılınca kayıtlı takım bir kez okunur.
  useEffect(() => {
    async function loadTeam() {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        // AsyncStorage sadece yazı saklar; JSON.parse yazıyı tekrar diziye çevirir.
        if (saved) setTeamIds(JSON.parse(saved));
      } catch (err) {
        console.warn('Takım okunamadı:', err);
      } finally {
        setLoaded(true);
      }
    }

    loadTeam();
  }, []);

  // Takım her değiştiğinde kaydedilir. Okuma bitmeden kaydedersek boş dizi eski takımı siler.
  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(teamIds)).catch((err) =>
      console.warn('Takım kaydedilemedi:', err)
    );
  }, [teamIds, loaded]);

  const isFull = teamIds.length >= TEAM_CAPACITY;

  function isInTeam(id) {
    return teamIds.includes(id);
  }

  function addToTeam(id) {
    // Aynı karakter iki kez eklenemez, kapasite aşılamaz.
    if (isInTeam(id) || isFull) return;
    setTeamIds([...teamIds, id]);
  }

  function removeFromTeam(id) {
    setTeamIds(teamIds.filter((teamId) => teamId !== id));
  }

  return (
    <TeamContext.Provider value={{ teamIds, isFull, isInTeam, addToTeam, removeFromTeam }}>
      {children}
    </TeamContext.Provider>
  );
}

// Ekranlarda kısaca: const { teamIds, addToTeam } = useTeam();
export function useTeam() {
  return useContext(TeamContext);
}
