import { SlashIcon } from "lucide-react"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "../ui/breadcrumb"
import { Link } from 'react-router';

interface Breadcrumb{
    label:string;
    to:string;
}


interface Props{
    currentPage: string;
    breadcrumbs?: Breadcrumb[];
}

export const CustomBreadcrumbs = ({currentPage, breadcrumbs = []}: Props) => {
  return (
    <Breadcrumb className="my-5">
      <BreadcrumbList>
        <BreadcrumbItem key="home">
          <BreadcrumbLink asChild key={`homeBLink`}>
            <Link to="/" key={`homeLink`}>Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        {
            breadcrumbs.map((bread)=>(
              <>
                <BreadcrumbItem key={bread.label}>
                  <BreadcrumbSeparator key={`${bread.label}Separator`}>
                    <SlashIcon />
                  </BreadcrumbSeparator>               
                  <BreadcrumbLink asChild key={`${bread.label}BLink`}>
                      <Link to={`/${bread.to}`} key={`${bread.label}Link`}>{bread.label}</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </>
            ))
        }
        
        <BreadcrumbSeparator key={`currentPageSeparator`}>
          <SlashIcon />
        </BreadcrumbSeparator>
        <BreadcrumbItem key={`currentPage`}>          
          <BreadcrumbLink className="text-black" key={"currentPageLink"}>
              {currentPage}
          </BreadcrumbLink>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>    
  )
}
