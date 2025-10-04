import { CaretDoubleUpIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer p-[40px] pt-[30px]">
      <div
        className="footer-contents-wrapper max-w-[1536px] mx-auto relative flex flex-col gap-[100px] pt-[52px] bg-[url(/assets/bg-footer.png)] bg-no-repeat"
        style={{ backgroundSize: "100% 100%" }}>
        <div className="footer-text-contents-wrapper flex justify-between gap-[50px] p-[40px]">
          <div className="tagline-title font-sans-paragraph font-bold text-4xl lg:text-5xl leading-10 lg:leading-12 text-white">
            <div>Temukan.</div>
            <div>Kumpulkan.</div>
            <div>Kuasai.</div>
          </div>
          <div className="direct-link-section grid grid-cols-3 _flex _justify-around gap-[10px] w-full max-w-[728px]">
            <div className="direct-link-wrapper flex flex-col gap-[10px]">
              <div className="link-title font-sans-paragraph font-medium text-sm lg:text-base leading-5 lg:leading-6 text-white">
                Jelajah
              </div>
              <div className="link-list font-sans-paragraph font-medium text-sm lg:text-base leading-5 lg:leading-6 text-neutral-500 flex flex-col gap-[4px]">
                <Link href="#" className="">
                  Tentang Degamon
                </Link>
                <Link href="#" className="">
                  Saluran Degamon
                </Link>
                <Link href="#" className="">
                  Tim Kami
                </Link>
                {/* <Link href="#" className="">
                  Berlangganan
                </Link> */}
                <Link href="#" className="">
                  Donasi
                </Link>
              </div>
            </div>
            <div className="direct-link-wrapper flex flex-col gap-[10px]">
              <div className="link-title font-sans-paragraph font-medium text-sm lg:text-base leading-5 lg:leading-6 text-white">
                Fitur
              </div>
              <div className="link-list font-sans-paragraph font-medium text-sm lg:text-base leading-5 lg:leading-6 text-neutral-500 flex flex-col gap-[4px]">
                <Link href="#">Degalog</Link>
                {/* <Link href="#">Kuis</Link> */}
              </div>
            </div>
            <div className="direct-link-wrapper flex flex-col gap-[10px]">
              <div className="link-title font-sans-paragraph font-medium text-sm lg:text-base leading-5 lg:leading-6 text-white">
                Bantuan
              </div>
              <div className="link-list font-sans-paragraph font-medium text-sm lg:text-base leading-5 lg:leading-6 text-neutral-500 flex flex-col gap-[4px]">
                <Link href="#">FAQ</Link>
                <Link href="#">Hubungi Kami</Link>
                <Link href="#">Panduan Pengguna</Link>
                <Link href="#">Kuisioner</Link>
                <Link href="#">Laporan Kesalahan Sistem</Link>
                <Link href="#">Catatan Rilis</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom-section flex justify-between items-end px-[40px] py-[20px]">
          <div className="copyright-section max-w-[296px] lg:max-w-none font-sans-paragraph font-medium text-xs leading-4 text-neutral-500">
            <div>
              &copy; 2025 Degamon by Desain Grafis Universitas Negeri Surabaya.
            </div>
            <div>Seluruh hak cipta dilindungi undang-undang.</div>
          </div>
          <div className="legal-section max-w-[268px] lg:max-w-none copyright-section font-sans-paragraph font-medium text-xs leading-4 text-neutral-500 flex items-center justify-end flex-wrap gap-[10px]">
            <div className="">Syarat&nbsp;&amp;&nbsp;Ketentuan</div>
            <div className="vertical-bar w-[1px] h-[11.5px] rounded-full bg-neutral-700"></div>
            <div className="">Kebijakan&nbsp;Privasi</div>
            <div className="vertical-bar w-[1px] h-[11.5px] rounded-full bg-neutral-700"></div>
            <div className="">Lisensi&nbsp;Aset</div>
            <div className="vertical-bar w-[1px] h-[11.5px] rounded-full bg-neutral-700"></div>
            <div className="">Versi&nbsp;1.0.0</div>
          </div>
        </div>
        <div className="on-top-btn-wrapper absolute bottom-0 -translate-y-0.5 flex justify-center w-full">
          <button className="on-top-btn flex flex-col items-center cursor-pointer">
            <CaretDoubleUpIcon width={14} height={14} className="text-black" />
            <div className="hidden lg:block font-sans-paragraph font-medium text-xs leading-4 text-black">
              Tap Untuk Kembali
            </div>
            <div className="lg:hidden font-sans-paragraph font-medium text-xs leading-4 text-black">
              Kembali
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
