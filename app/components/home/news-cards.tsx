import {
  ChartBarIcon,
  ChatDotsIcon,
  HeartIcon,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";

export default function NewsCards() {
  return (
    <div className="news-cards flex flex-col gap-[20px]">
      {Array(3)
        .fill(null)
        .map((_, i) => {
          const description = `Hari ini menjadi awal petualangan baru bagi para penggemar monster fantasi! Website resmi Degamon kini telah dibuka untuk umum, menghadirkan pengalaman interaktif bagi para pelatih untuk menjelajahi, mengoleksi, dan berinteraksi dengan berbagai monster unik. Di versi awal ini, kamu bisa:
Melihat daftar monster Degamon lengkap dengan elemen, statistik, dan kelemahannya.
Mengenal cerita dan habitat dari setiap Degamon.
Bergabung menjadi anggota untuk mengakses fitur eksklusif di masa mendatang.
Kami masih terus mengembangkan fitur-fitur menarik lainnya, termasuk arena pertempuran, perdagangan, dan event-event seru. Jadilah salah satu pelatih pertama yang memulai perjalanan di Dunia Degamon! 🚀`;

          return (
            <div
              key={i}
              className="news-card flex flex-col md:flex-row gap-[20px] md:gap-[40px] p-[30px] rounded-[12px] bg-white border border-neutral-300">
              <div className="card-image relative w-full md:w-[240px] _md:h-[166px] aspect-[240/166] shrink-0">
                <Image
                  src="/assets/degamon-bg-red.png"
                  alt=""
                  fill
                  sizes="(max-width: 767px) 100vw, 240px"
                  className="image-cover image-center rounded-[8px] shrink-0"
                />
              </div>
              <div className="card-details flex flex-col gap-[20px] overflow-hidden">
                <div className="card-details-top flex flex-col-reverse md:flex-row gap-[20px] md:gap-0">
                  <div className="card-details-main-text w-full md:pr-[60px] flex flex-col gap-[10px] overflow-hidden">
                    <div className="card-details-title font-sans-paragraph font-semibold text-[24px] leading-8 text-black truncate">
                      Degamon Resmi Hadir: Jelajahi Dunia Monster Fantasi Secara
                      Online!
                    </div>
                    <div className="card-details-description font-sans-paragraph font-normal text-xs leading-4 text-neutral-500 line-clamp-5 whitespace-pre-line">
                      {description}
                    </div>
                  </div>
                  <div className="md:w-[150px] flex justify-between items-center md:items-start md:justify-end gap-[20px]">
                    <div className="card-details-author flex md:hidden items-center gap-[6px]">
                      <div className="card-details-author-avatar relative w-[24px] h-[24px]">
                        <Image
                          src="/assets/degamon-profile-avatar.png"
                          alt=""
                          fill
                          sizes="24px"
                          className="image-cover image-center rounded-full"
                        />
                      </div>
                      <div className="card-details-author-name font-sans-paragraph font-medium text-xs leading-4 text-neutral-500">
                        Degamon Official
                      </div>
                    </div>
                    <div className="card-details-date font-sans-paragraph font-normal text-xs leading-4 text-neutral-500">
                      10 Oktober 2025
                    </div>
                  </div>
                </div>
                <div className="card-details-bottom flex justify-between">
                  <div className="card-details-author hidden md:flex items-center gap-[6px]">
                    <div className="card-details-author-avatar relative w-[24px] h-[24px]">
                      <Image
                        src="/assets/degamon-profile-avatar.png"
                        alt=""
                        fill
                        sizes="24px"
                        className="image-cover image-center rounded-full"
                      />
                    </div>
                    <div className="card-details-author-name font-sans-paragraph font-medium text-xs leading-4 text-neutral-500">
                      Degamon Official
                    </div>
                  </div>
                  <div className="card-details-stats flex items-center gap-[14px] md:gap-[20px] text-neutral-400">
                    <div className="card-details-stats-content flex items-center gap-[4px] md:gap-[5px]">
                      <ChartBarIcon
                        weight="fill"
                        className="w-[18px] md:w-[20px] h-[18px] md:h-[20px]"
                      />
                      <div className="text-xs md:text-base">16.000</div>
                    </div>
                    <div className="card-details-stats-content flex items-center gap-[4px] md:gap-[5px]">
                      <ChatDotsIcon
                        weight="fill"
                        className="w-[18px] md:w-[20px] h-[18px] md:h-[20px]"
                      />
                      <div className="text-xs md:text-base">16.000</div>
                    </div>
                    <div className="card-details-stats-content flex items-center gap-[4px] md:gap-[5px]">
                      <HeartIcon
                        weight="fill"
                        className="w-[18px] md:w-[20px] h-[18px] md:h-[20px]"
                      />
                      <div className="text-xs md:text-base">16.000</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
    </div>
  );
}
