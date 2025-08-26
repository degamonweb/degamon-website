// popular-degamon.tsx
import { FireIcon, RocketLaunchIcon } from "@phosphor-icons/react/dist/ssr";
import HomePagination from "./home-pagination";
import PopularDegamonCards from "./popular-degamon-cards";

export default function PopularDegamon() {
  return (
    <section className="popular-degamon-section">
      <div className="running-text">{/* Tambahkan teks berjalan */}</div>
      <div className="content-section">
        <div className="content-wrapper">
          <div className="content-top-section">
            <div className="content-title-wrapper">
              <div className="icon-wrapper">
                <RocketLaunchIcon width={18} height={18} weight="fill" />
              </div>
              <div className="content-title">Degamon terpopuler musim ini</div>
            </div>
            <div className="view-more">Lihat selengkapnya</div>
          </div>
          <PopularDegamonCards />
          {/* Begin: jangan diubah */}
          <div className="pagination-wrapper flex justify-center">
            <HomePagination />
          </div>
          {/* End */}
        </div>
        <div className="content-wrapper">
          <div className="content-top-section">
            <div className="content-title-wrapper">
              <div className="icon-wrapper">
                <FireIcon width={18} height={18} weight="fill" />
              </div>
              <div className="content-title">Degamon terpopuler bulan ini</div>
            </div>
            <div className="view-more">Lihat selengkapnya</div>
          </div>
          <PopularDegamonCards />
          {/* Begin: jangan diubah */}
          <div className="pagination-wrapper flex justify-center">
            <HomePagination />
          </div>
          {/* End */}
        </div>
      </div>
    </section>
  );
}
