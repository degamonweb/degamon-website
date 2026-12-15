import { Metadata } from "next";
import LegalDocument from "@/app/components/legal/legal-document";
import { licenseContent } from "@/content/legal/license";

export const metadata: Metadata = {
  title: "Lisensi Aset",
  description:
    "Aturan pemakaian aset Degamon: karakter monster, ilustrasi, kartu TCG, dan logo, serta cara meminta izin penggunaan komersial.",
  alternates: {
    canonical: "/lisensi-aset",
  },
};

export default function AssetLicensePage() {
  return <LegalDocument content={licenseContent} />;
}
