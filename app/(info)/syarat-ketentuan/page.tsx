import { Metadata } from "next";
import LegalDocument from "@/app/components/legal/legal-document";
import { termsContent } from "@/content/legal/terms";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description:
    "Syarat dan Ketentuan penggunaan Degamon: hak kekayaan intelektual, karya kreator, donasi, aturan komunitas, dan privasi.",
  alternates: {
    canonical: "/syarat-ketentuan",
  },
};

export default function TermsPage() {
  return <LegalDocument content={termsContent} />;
}
