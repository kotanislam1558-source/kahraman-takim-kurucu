import { createContext, useContext, useState } from 'react';
import { TEAM_CAPACITY } from '../utils/teamRules';

const TeamContext = createContext(null);

// Takımı tüm ekranlarla paylaşır. Karakterin tamamı değil sadece id'si tutulur.
export function TeamProvider({ children }) {
  const [teamIds, setTeamIds] = useState([]);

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
