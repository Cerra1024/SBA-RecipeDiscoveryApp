import { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

interface FavoritesContextType {
  favoriteIds: string[];
  addFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined
);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useLocalStorage<string[]>(
    'favorite-recipes',
    []
  );

  function addFavorite(id: string) {
    setFavoriteIds((prevIds) => {
      if (prevIds.includes(id)) {
        return prevIds;
      }

      return [...prevIds, id];
    });
  }

  function removeFavorite(id: string) {
    setFavoriteIds((prevIds) => prevIds.filter((favoriteId) => favoriteId !== id));
  }

  function isFavorite(id: string) {
    return favoriteIds.includes(id);
  }

  return (
    <FavoritesContext.Provider
      value={{ favoriteIds, addFavorite, removeFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error('useFavorites must be used inside FavoritesProvider');
  }

  return context;
}
