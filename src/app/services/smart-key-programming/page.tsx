import type { Metadata } from "next";
import { SmartKeyServicePage } from "./SmartKeyServicePage";
import { smartKeyPage } from "./content";

export const metadata: Metadata = {
  title: smartKeyPage.title,
  description: smartKeyPage.description,
  alternates: {
    canonical: smartKeyPage.href,
  },
  openGraph: {
    title: smartKeyPage.title,
    description: smartKeyPage.description,
    url: smartKeyPage.href,
  },
  twitter: {
    title: smartKeyPage.title,
    description: smartKeyPage.description,
  },
};

export default function SmartKeyProgrammingPage() {
  return <SmartKeyServicePage />;
}
