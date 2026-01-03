import { heroApi } from "../api/hero.api"
import type { Hero } from "../interfaces/hero.interface";

interface Options{
    name?: string;
    team?: string;
    category?: string;
    universe?: string;
    status?: string;
    strength?: string;
}

const BASE_URL = import.meta.env.VITE_API_URL;

export const searchHeroesAction = async(params: Options): Promise<Hero[]> => {

    if(!params.name && !params.category && !params.status && !params.strength && !params.team && !params.universe) {
        return [];
    }
    const {data} = await heroApi.get<Hero[]>("/search",
    {
      params: {name: params.name, 
                category: params.category,
                status: params.status,
                strength: params.strength,
                team: params.team,
                universe: params.universe
              }
    });

    return  data.map(hero => ({
        ...hero,
        image: `${BASE_URL}/images/${hero.image}`
    }));
}

