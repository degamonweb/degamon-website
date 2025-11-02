import Cards from "../components/degalog/cards";
import Navbar from "../components/degalog/navbar";
import Pagination from "../components/degalog/pagination";
import Search from "../components/degalog/search";
import Title from "../components/degalog/title";
import Footer from "../components/footer";

export default function Degalog(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  return (
    <div className="degalog-main-container">
      <div className="degalog-top-container px-[20px] md:px-[40px] py-[50px] md:py-[40px]">
        <Navbar />
        <Title />
        <Search />
        <Cards />
        <Pagination />
      </div>
      <Footer />
    </div>
  );
}
