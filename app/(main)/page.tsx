import Footer from "../components/footer";
import Hero from "../components/home/hero";
import Overview from "../components/home/overview";
import ChoseMonster from "../components/home/chose-monster";
// import PopularDegamon from "../components/home/popular-degamon";
// import PopularIllustrators from "../components/home/popular-illustrators";
// import PopularCollections from "../components/home/popular-collections";
import FindDegamonWorld from "../components/home/find-degamon-world";
import News from "../components/home/news";
import CTACards from "../components/home/cta-cards";

export default function Home() {
  return (
    <div className="home-main-container">
      <Hero />
      <Overview />
      <ChoseMonster />
      {/* <PopularDegamon /> */}
      {/* <PopularIllustrators /> */}
      {/* <PopularCollections /> */}
      <FindDegamonWorld />
      {/* <News /> */}
      <CTACards />
      <Footer />
    </div>
  );
}
