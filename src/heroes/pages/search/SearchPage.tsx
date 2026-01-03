import { CustomJumbotron } from '@/components/custom/CustomJumbotron';
import { HeroStats } from '@/heroes/components/HeroStats';
import { SearchControls } from './ui/SearchControls';
import { CustomBreadcrumbs } from '@/components/custom/CustomBreadcrumbs';
import { searchHeroesAction } from '@/heroes/actions/search-heroes.action';
import { HeroGrid } from '@/heroes/components/HeroGrid';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router';

export const SearchPage = () => {

  const [searchParams ] = useSearchParams();
  const name = searchParams.get("name") ?? "";
  const strength = searchParams.get("strength") ?? "";

  const {data: heroData = []} = useQuery({
      queryKey:['search', {name, strength}],
      queryFn: () => searchHeroesAction({name, strength}),
      staleTime: 1000 * 60 * 5, //milisegundos
      retry: false
    });

  return (
    <>
      <CustomJumbotron
              title="Search"
              paragraph ="Search your favorite superheroes" />

      <CustomBreadcrumbs 
      currentPage='Search' 
      // breadcrumbs={[{label:"HOME", to:"/1"}, {label:"HOME1", to:"/2"}, {label:"HOME2", to:"/3"}]}
      />
      <HeroStats/>
      <SearchControls/>
      <HeroGrid heroes={heroData}/>
    </>
  )
}

export default SearchPage;
