import { useQuery } from "@tanstack/react-query";
import { getHeroesByPageAction } from "../actions/get-heroes-by-page.action";



export const usePaginatedHero = (currentPage: number, limit: number, category: string) => {
    return useQuery({
    queryKey:['heroes', {currentPage, limit, category}],
    queryFn: ()=> getHeroesByPageAction(currentPage, limit, category),
    staleTime: 1000 * 60 * 5 //milisegundos
  });  
}
