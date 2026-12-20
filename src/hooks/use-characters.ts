import { useEffect, useState } from 'react';
import { fetchCharacters } from '@/services/characterApi';
import type { Character, LoadStatus } from '@/types/character';

// Karakter listesini useEffect içinde fetch ile çeker ve useState ile tutar.
// NOT: Veri yalnızca bir kez çekilmeli. Bu hook uygulamada tek bir yerde
// çağrılmalı (sonraki adımda Context Provider içinde); detay ve takım
// ekranları veriyi oradan okur, tekrar istek atmaz.
export function useCharacters() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadCharacters() {
      try {
        const data = await fetchCharacters();
        if (!ignore) setCharacters(data);
      } catch {
        if (!ignore) setError('Karakterler yüklenemedi. İnternet bağlantını kontrol et.');
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadCharacters();

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  // Hata sonrası "Tekrar Dene" butonu için.
  const retry = () => {
    setLoading(true);
    setError(null);
    setReloadKey((k) => k + 1);
  };

  let status: LoadStatus = 'success';
  if (loading) status = 'loading';
  else if (error) status = 'error';
  else if (characters.length === 0) status = 'empty';

  return { characters, status, error, retry };
}
