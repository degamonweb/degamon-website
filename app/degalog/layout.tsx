import Navbar from "@/app/components/degalog/navbar";
import dynamic from "next/dynamic";

const Footer = dynamic(() => import("@/app/components/footer"));

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="degalog-layout overflow-hidden">
      <div className="px-[20px] md:px-[40px] py-[50px] md:py-[40px]">
        <Navbar />
        {children}
      </div>
      <Footer />
    </div>
  );
}
