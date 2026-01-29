import dynamic from "next/dynamic";

const BackgroundGlows = dynamic(
  () => import("../components/background-glows")
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="main-layout relative">
      <BackgroundGlows />
      {children}
    </div>
  );
}
