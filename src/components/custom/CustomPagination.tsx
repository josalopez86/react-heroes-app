import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';
import { useSearchParams } from 'react-router';

interface Props {
  totalPages: number;
}

export const CustomPagination = ({ totalPages }: Props) => {

  const [searchParams, setSearchParams] = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const currentPage = isNaN(+page) ? 1 : +page;

  const handlePage = (page: number) => {

    if(page<=0 || page > totalPages) return;
    
    searchParams.set("page", page.toString());

    setSearchParams(searchParams);
  }

  return (
    <div className="flex items-center justify-center space-x-2">
      <Button variant="outline" size="sm" disabled={+currentPage === 1}
      onClick={() =>{handlePage(currentPage-1)}}>
        <ChevronLeft className="h-4 w-4" />
        Previous
      </Button>

      {Array.from({ length: totalPages }).map((_, index) => (
        <Button
          key={index}
          variant={+currentPage === index + 1 ? 'default' : 'outline'}
          size="sm"
          onClick={() =>{handlePage(index+1)}}
        >
          {index + 1}
        </Button>
      ))}

      <Button variant="outline" size="sm" disabled={+currentPage === totalPages}
      onClick={() =>{handlePage(currentPage+1)}}>
        Next
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
};