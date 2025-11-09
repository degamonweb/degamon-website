import Cards from "../components/degalog/cards";
import Pagination from "../components/degalog/pagination";
import Search from "../components/degalog/search";
import Title from "../components/degalog/title";

export default function Degalog(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  return (
    <div className="degalog-main-container mt-[40px] md:mt-[40px]">
      <Title />
      <Search />
      <Cards />
      <Pagination />
    </div>
  );
}
