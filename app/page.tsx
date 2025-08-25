import Footer from "./components/footer";
import HomeNavbar from "./components/home/home-navbar";
import Hero from "./components/home/hero";
import Overview from "./components/home/overview";
import ChoseMonster from "./components/home/chose-monster";

export default function Home() {
  return (
    <div>
      <Hero />
      <Overview />
      <ChoseMonster />
      {/* <Footer /> */}
    </div>
  );
}
