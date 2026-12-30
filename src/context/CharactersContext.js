import { createContext, useContext, useEffect, useState } from 'react';

const API_URL =
  'https://gist.githubusercontent.com/canmese/b342a0ac9755ad2637aeee42aef67dbb/raw/0f9ac3a7be53c31afcbfe51e56e200b13a944821/game-data.json';

const CharactersContext = createContext(null);

// Karakterleri bir kez çeker ve altındaki tüm ekranlarla paylaşır.
export function CharactersProvider({ children }) {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Boş bağımlılık dizisi [] : istek sadece uygulama açılınca bir kez atılır.
  useEffect(() => {
    async function fetchCharacters() {
      try {
        const response = await fetch(API_URL);
        // fetch, 404/500 gibi cevaplarda hata fırlatmaz; bu yüzden elle kontrol ediyoruz.
        if (!response.ok) {
          throw new Error(`Sunucu hatası: ${response.status}`);
        }
        const data = await response.json();
        setCharacters(data);
      } catch (err) {
        setError('Karakterler yüklenemedi. İnternet bağlantını kontrol et.');
      } finally {
        setLoading(false);
      }
    }

    fetchCharacters();
  }, []);

  return (
    <CharactersContext.Provider value={{ characters, loading, error }}>
      {children}
    </CharactersContext.Provider>
  );
}

// Ekranlarda kısaca: const { characters } = useCharacters();
export function useCharacters() {
  return useContext(CharactersContext);
}
