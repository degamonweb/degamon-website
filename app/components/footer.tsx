import { CaretDoubleUpIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer py-[50px]">
      <div className="footer-contents-wrapper relative">
        <div className="footer-text-contents-wrapper">
          <div className="tagline-title">Temukan. Kumpulkan. Kuasai.</div>
          <div className="direct-link-section">
            <div className="direct-link-wrapper">
              <div className="link-title">Jelajah</div>
              <div className="link-list">
                <Link href="#" className="">
                  Tentang Degamon
                </Link>
                <Link href="#" className="">
                  Saluran Degamon
                </Link>
                <Link href="#" className="">
                  Tim Kami
                </Link>
                <Link href="#" className="">
                  Berlangganan
                </Link>
                <Link href="#" className="">
                  Donasi
                </Link>
              </div>
            </div>
            <div className="direct-link-wrapper">
              <div className="link-title">Fitur</div>
              <div className="link-list">
                <Link href="#">Degalog</Link>
                <Link href="#">Kuis</Link>
              </div>
            </div>
            <div className="direct-link-wrapper">
              <div className="link-title">Bantuan</div>
              <div className="link-list">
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
        <div className="footer-bottom-section">
          <div className="copyright-section"></div>
          <div className="legal-section">
            <div className="">Syarat &amp; Ketentuan</div>
            <div className="vertical-bar"></div>
            <div className="">Kebijakan Privasi</div>
            <div className="vertical-bar"></div>
            <div className="">Lisensi Aset</div>
            <div className="vertical-bar"></div>
            <div className="">Versi 1.0.0</div>
          </div>
        </div>
        <button className="on-top-btn absolute hidden">
          <CaretDoubleUpIcon width={14} height={14} className="text-black" />
          <div className="">Tap Untuk Kembali</div>
        </button>
      </div>
    </footer>
  );
}
