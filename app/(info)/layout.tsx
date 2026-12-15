import Footer from "../components/footer";

/**
 * Layout bersama untuk halaman informasi (Kebijakan Privasi, S&K, Lisensi Aset, Catatan Rilis).
 * Route group tidak memengaruhi URL.
 */
export default function InfoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <main className="info-main-container px-[20px] md:px-[40px] py-[50px] md:py-[40px]">
        <div className="max-w-[1120px] mx-auto">{children}</div>
      </main>
      <Footer />
    </>
  );
}
