import Footer from "./components/footer";
import HomeNavbar from "./components/home-navbar";
import Hero from "./components/home/hero";
import Overview from "./components/home/overview";

export default function Home() {
  return (
    <div>
      <HomeNavbar />
      <Hero />
      <Overview />
      <Footer />
    </div>
  );
}
