import { CaretDoubleUpIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer px-[20px] md:px-[40px] pt-[30px] pb-[20px] md:pb-[40px]">
      <div
        className="footer-contents-wrapper max-w-[1536px] mx-auto relative flex flex-col gap-0 md:gap-[100px] md:pt-[52px] bg-[url(/assets/bg-footer-mobile.webp)] md:bg-[url(/assets/bg-footer.webp)] bg-no-repeat"
        style={{ backgroundSize: "100% 100%" }}>
        <div className="footer-text-contents-wrapper flex flex-col md:flex-row justify-between gap-[30px] md:gap-[50px] px-[20px] md:px-[40px] py-[40px]">
          <div className="tagline-title font-sans-paragraph font-bold text-4xl lg:text-5xl leading-10 lg:leading-12 text-white text-center md:text-left">
            <div>Temukan.</div>
            <div>Kumpulkan.</div>
            <div>Kuasai.</div>
          </div>
          <div className="direct-link-section grid grid-cols-1 md:grid-cols-3 _flex _justify-around gap-[18px] md:gap-[10px] w-full max-w-[728px] text-center md:text-left">
            <div className="direct-link-wrapper flex flex-col gap-[10px]">
              <div className="link-title font-sans-paragraph font-medium text-sm lg:text-base leading-5 lg:leading-6 text-white">
                Jelajah
              </div>
              <div className="link-list font-sans-paragraph font-medium text-sm lg:text-base leading-5 lg:leading-6 text-neutral-500 flex flex-col gap-[4px]">
                <Link
                  href="#"
                  className="hover:text-white hover:font-medium active:text-red-700 transition-all duration-300">
                  Tentang Degamon
                </Link>
                <Link
                  href="https://whatsapp.com/channel/0029Vb6A7hFH5JLvy6mJ5a3w"
                  target="_blank"
                  className="hover:text-white hover:font-medium active:text-red-700 transition-all duration-300">
                  Saluran Degamon
                </Link>
                <Link
                  href="#"
                  className="hover:text-white hover:font-medium active:text-red-700 transition-all duration-300">
                  Tim Kami
                </Link>
                {/* <Link href="#" className="">
                  Berlangganan
                </Link> */}
                <Link
                  href="https://saweria.co/DegamonOfficial"
                  target="_blank"
                  className="hover:text-white hover:font-medium active:text-red-700 transition-all duration-300">
                  Donasi
                </Link>
              </div>
            </div>
            <div className="direct-link-wrapper flex flex-col gap-[10px]">
              <div className="link-title font-sans-paragraph font-medium text-sm lg:text-base leading-5 lg:leading-6 text-white">
                Fitur
              </div>
              <div className="link-list font-sans-paragraph font-medium text-sm lg:text-base leading-5 lg:leading-6 text-neutral-500 flex flex-col gap-[4px]">
                <Link
                  href="/degalog"
                  className="hover:text-white hover:font-medium active:text-red-700 transition-all duration-300">
                  Degalog
                </Link>
                {/* <Link href="#">Kuis</Link> */}
              </div>
            </div>
            <div className="direct-link-wrapper flex flex-col gap-[10px]">
              <div className="link-title font-sans-paragraph font-medium text-sm lg:text-base leading-5 lg:leading-6 text-white">
                Bantuan
              </div>
              <div className="link-list font-sans-paragraph font-medium text-sm lg:text-base leading-5 lg:leading-6 text-neutral-500 flex flex-col gap-[4px]">
                <Link
                  href="#"
                  className="hover:text-white hover:font-medium active:text-red-700 transition-all duration-300">
                  FAQ
                </Link>
                <Link
                  href="#"
                  className="hover:text-white hover:font-medium active:text-red-700 transition-all duration-300">
                  Hubungi Kami
                </Link>
                <Link
                  href="#"
                  className="hover:text-white hover:font-medium active:text-red-700 transition-all duration-300">
                  Panduan Pengguna
                </Link>
                <Link
                  href="#"
                  className="hover:text-white hover:font-medium active:text-red-700 transition-all duration-300">
                  Kuisioner
                </Link>
                <Link
                  href="#"
                  className="hover:text-white hover:font-medium active:text-red-700 transition-all duration-300">
                  Laporan Kesalahan Sistem
                </Link>
                <Link
                  href="#"
                  className="hover:text-white hover:font-medium active:text-red-700 transition-all duration-300">
                  Catatan Rilis
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom-section flex flex-col-reverse gap-[10px] md:gap-0 md:flex-row md:justify-between md:items-end px-[20px] md:px-[40px] py-[20px]">
          <div className="copyright-section flex md:block flex-wrap md:max-w-[296px] lg:max-w-none font-sans-paragraph font-medium text-xs leading-4 text-neutral-500 text-center md:text-left">
            <div className="hidden md:block">
              &copy; 2025 Degamon by Desain Grafis Universitas Negeri Surabaya.
            </div>
            <div className="hidden md:block">
              Seluruh hak cipta dilindungi undang-undang.
            </div>
            <div className="md:hidden">
              &copy; 2025 Degamon by Desain Grafis Universitas Negeri Surabaya.
              Seluruh hak cipta dilindungi undang-undang.
            </div>
          </div>
          <div className="legal-section md:max-w-[268px] lg:max-w-none copyright-section font-sans-paragraph font-medium text-xs leading-4 text-neutral-500 flex items-center justify-center md:justify-end flex-wrap gap-[10px]">
            <div className="hover:text-white hover:font-medium transition-colors duration-300 cursor-pointer">
              Syarat&nbsp;&amp;&nbsp;Ketentuan
            </div>
            <div className="vertical-bar w-[1px] h-[11.5px] rounded-full bg-neutral-700"></div>
            <div className="hover:text-white hover:font-medium transition-colors duration-300 cursor-pointer">
              Kebijakan&nbsp;Privasi
            </div>
            <div className="vertical-bar w-[1px] h-[11.5px] rounded-full bg-neutral-700"></div>
            <div className="hover:text-white hover:font-medium transition-colors duration-300 cursor-pointer">
              Lisensi&nbsp;Aset
            </div>
            <div className="vertical-bar w-[1px] h-[11.5px] rounded-full bg-neutral-700"></div>
            <div className="hover:text-white hover:font-medium transition-colors duration-300 cursor-pointer">
              Versi&nbsp;1.0.0
            </div>
          </div>
        </div>
        <div className="on-top-btn-wrapper static md:absolute md:bottom-0 md:-translate-y-0.5 flex justify-center w-full md:h-0 mt-[15px] md:mt-0">
          <a
            href="#"
            className="on-top-btn static flex flex-col items-center cursor-pointer active:scale-95 transition-all duration-300 group shrink-0 md:h-fit md:translate-y-[-100%]">
            <CaretDoubleUpIcon
              width={14}
              height={14}
              className="text-black transition-all duration-300 group-hover:-translate-y-1 shrink-0"
            />
            <div className="hidden lg:block font-sans-paragraph font-medium text-xs leading-4 text-black">
              Tap Untuk Kembali
            </div>
            <div className="lg:hidden font-sans-paragraph font-medium text-xs leading-4 text-black">
              Kembali
            </div>
          </a>
        </div>
      </div>
    </footer>
  );
}
