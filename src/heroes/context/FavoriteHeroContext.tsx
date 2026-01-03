import { createContext, type PropsWithChildren, useEffect, useState } from 'react';
import type { Hero } from "../interfaces/hero.interface";

interface FavoriteHeroContext{
    //State
    favorites: Hero[];
    favoriteCount: number;

    //Methods
    isFavorite: (hero: Hero) => boolean;
    toggleFavorite: (hero: Hero) => void;

}

const FAVORITELOCALSTORAGE = "FAVORITELOCALSTORAGE";

const getFavoritesFromLocalStorage = (): Hero[] =>{
    const favorites = localStorage.getItem(FAVORITELOCALSTORAGE);

    return favorites ? JSON.parse(favorites) : [];
}

export const FavoriteHeroContext = createContext({} as FavoriteHeroContext);

export const FavoriteHeroProvider = ({children}: PropsWithChildren) => {

    const [favorites, setFavorites] = useState<Hero[]>(getFavoritesFromLocalStorage());

    useEffect(()=>{

        localStorage.setItem(FAVORITELOCALSTORAGE, JSON.stringify(favorites));

        
    }, [favorites]);

    const toggleFavorites = (hero: Hero) =>{
        const heroExist = favorites.find(f => f.id === hero.id );

        if(heroExist){
            setFavorites(favorites.filter(f=> f.id !== hero.id));
            return;
        }

        setFavorites([...favorites, hero]);
    }

    const isFavorite = (hero: Hero): boolean =>{

        return favorites.some(f=> f.id === hero.id);

        
    }

  return (
    <FavoriteHeroContext
    value={{
        //state
        favorites: favorites,
        favoriteCount: favorites.length,

        //methods
        isFavorite: isFavorite,
        toggleFavorite: toggleFavorites
        
    }}>
        {children}
    </FavoriteHeroContext>
  )
}
