import Link from "next/link";
import ScrollToTop from "./footer/scroll-to-top";
import CookieSettingsButton from "./consent/cookie-settings-button";
import { APP_VERSION } from "@/lib/version";

const linkClass =
  "hover:text-white active:text-red-700 transition-colors duration-300";

function SoonBadge() {
  return (
    <span className="soon-badge whitespace-nowrap rounded-[16px] bg-neutral-100 px-[8px] py-[6px] font-label text-xs leading-none uppercase text-black mix-blend-overlay">
      Segera Hadir
    </span>
  );
}

function SoonItem({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center md:justify-start gap-[10px] whitespace-nowrap">
      <span>{label}</span>
      <SoonBadge />
    </div>
  );
}

const linkListClass =
  "link-list font-sans-paragraph font-medium text-base leading-6 text-neutral-500 flex flex-col gap-[4px]";
const linkTitleClass =
  "link-title font-sans-paragraph font-medium text-base leading-6 text-white";
const dividerClass = "vertical-bar w-[1px] h-[11.5px] rounded-full bg-neutral-700";

const START_YEAR = 2025;

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const copyrightYears =
    currentYear > START_YEAR ? `${START_YEAR}\u2013${currentYear}` : `${START_YEAR}`;
  return (
    <footer className="footer px-[14px] md:px-[40px] pt-[30px] pb-[20px] md:pb-[40px]">
      <div
        className="footer-contents-wrapper max-w-[1536px] mx-auto relative flex flex-col gap-0 pt-[38px] md:pt-[52px] bg-[url(/assets/home/footer-shape-bg-mobile.svg)] md:bg-[url(/assets/home/footer-shape-bg-tablet.svg)] lg:bg-[url(/assets/home/footer-shape-bg.svg)] bg-no-repeat"
        style={{ backgroundSize: "100% 100%" }}>
        <div
          aria-hidden
          className="footer-logo-watermark pointer-events-none absolute left-[20.45%] top-[64px] hidden md:block w-[56.58%] aspect-[678.896/318.753] bg-[url(/assets/home/footer-logo.svg)] bg-no-repeat mix-blend-soft-light"
          style={{ backgroundSize: "100% 100%" }}
        />
        <div className="footer-text-contents-wrapper relative lg:min-h-[331px] flex flex-col md:flex-row md:justify-start lg:justify-between gap-[60px] md:gap-[clamp(24px,4vw,50px)] lg:gap-[50px] px-[20px] md:px-[clamp(24px,4.2vw,40px)] py-[40px]">
          <div className="tagline-title font-sans-paragraph font-bold text-4xl md:text-[clamp(28px,3.75vw,36px)] md:leading-[clamp(32px,4.2vw,40px)] lg:text-5xl leading-10 lg:leading-[48px] text-[#f8f9fa] text-center md:text-left md:whitespace-nowrap">
            <div>Temukan.</div>
            <div>Kumpulkan.</div>
            <div>Kuasai.</div>
          </div>
          <div className="direct-link-section grid grid-cols-1 gap-[20px] md:flex md:flex-1 md:flex-wrap md:items-start md:gap-x-[clamp(20px,3vw,40px)] md:gap-y-[20px] lg:flex-none lg:flex-nowrap lg:gap-[50px] lg:justify-end text-center md:text-left">
            <div className="direct-link-wrapper flex flex-col gap-[10px]">
              <div className={linkTitleClass}>Jelajah</div>
              <div className={linkListClass}>
                <SoonItem label="Tentang Degamon" />
                <Link
                  href="https://whatsapp.com/channel/0029Vb6A7hFH5JLvy6mJ5a3w"
                  target="_blank"
                  className={linkClass}>
                  Saluran Degamon
                </Link>
                <SoonItem label="Tim Kami" />
                <SoonItem label="Karir" />
                <SoonItem label="Donasi" />
              </div>
            </div>
            <div className="direct-link-wrapper flex flex-col gap-[10px]">
              <div className={linkTitleClass}>Layanan</div>
              <div className={linkListClass}>
                <Link href="/degalog" className={linkClass}>
                  DegaLog
                </Link>
                <SoonItem label="Kuis" />
              </div>
            </div>
            <div className="direct-link-wrapper flex flex-col gap-[10px]">
              <div className={linkTitleClass}>Bantuan</div>
              <div className={linkListClass}>
                <SoonItem label="FAQ" />
                <SoonItem label="Hubungi Kami" />
                <SoonItem label="Panduan Pengguna" />
                <SoonItem label="Kuesioner" />
                <SoonItem label="Laporan Kesalahan Sistem" />
                <Link href="/catatan-rilis" className={linkClass}>
                  Catatan Rilis
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom-section relative flex flex-col-reverse gap-[10px] md:gap-0 md:flex-row md:justify-between md:items-end px-[20px] md:px-[40px] pt-[20px] pb-[60px] md:py-[20px]">
          <div className="copyright-section flex md:block flex-wrap md:max-w-[296px] lg:max-w-none font-sans-paragraph font-medium text-xs leading-4 text-neutral-500 text-center md:text-left">
            <div className="hidden md:block">
              &copy; {copyrightYears} Degamon by Desain Grafis Universitas Negeri Surabaya.
            </div>
            <div className="hidden md:block">
              Seluruh hak cipta dilindungi undang-undang.
            </div>
            <div className="md:hidden">
              &copy; {copyrightYears} Degamon by Desain Grafis Universitas Negeri Surabaya.
              Seluruh hak cipta dilindungi undang-undang.
            </div>
          </div>
          <div className="legal-section md:max-w-[268px] lg:max-w-[449px] font-sans-paragraph font-medium text-xs leading-4 text-neutral-500 flex items-center justify-center md:justify-end flex-wrap gap-[10px]">
            <Link
              href="/syarat-ketentuan"
              className="hover:text-white transition-colors duration-300 cursor-pointer">
              Syarat&nbsp;&amp;&nbsp;Ketentuan
            </Link>
            <div className={dividerClass}></div>
            <Link
              href="/kebijakan-privasi"
              className="hover:text-white transition-colors duration-300 cursor-pointer">
              Kebijakan&nbsp;Privasi
            </Link>
            <div className={dividerClass}></div>
            <CookieSettingsButton />
            <div className={dividerClass}></div>
            <Link
              href="/lisensi-aset"
              className="hover:text-white transition-colors duration-300 cursor-pointer">
              Lisensi&nbsp;Aset
            </Link>
            <div className={dividerClass}></div>
            <Link
              href="/catatan-rilis"
              className="hover:text-white transition-colors duration-300 cursor-pointer">
              Versi&nbsp;{APP_VERSION}
            </Link>
          </div>
        </div>
        <div className="on-top-btn-wrapper absolute bottom-0 -translate-y-0.5 flex justify-center w-full h-0">
          <ScrollToTop />
        </div>
      </div>
    </footer>
  );
}
