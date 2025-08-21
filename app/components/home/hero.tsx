import Image from "next/image";
import HomeNavbar from "../home-navbar";

export default function Hero() {
  return (
    <section className="hero-section p-spacing-10 pb-0">
      <div className="top-section">
        <div className="home-section">
          {/* navbarSection */}
          <HomeNavbar />
          <div className="content-section"></div>
          <div className="scroll-cta-section"></div>
        </div>
        <div className="hero-bg-wrapper absolute inset-0 z-0">
          <Image
            src="/assets/bg-hero.png"
            alt=""
            width={100}
            height={100}
            className="hero-bg hidden"
          />
          <div className="shape-bg">
            <div className="shape-1 bg-white/60"></div>
            <div className="grouped-shape-2">
              <div className="shape-2"></div>
              <Image
                src="/assets/degamon-logo.png"
                alt=""
                width={5}
                height={5}
                className="hidden"
              />
            </div>
            <div className="shape-3"></div>
            <div className="shape-4"></div>
          </div>
        </div>
      </div>
      <div className="realtime-stats-section"></div>
    </section>
  );
}
