import type { Metadata } from "next";
import { LockoutGuidePage } from "./LockoutGuidePage";
import { lockoutGuide } from "./content";

export const metadata: Metadata = {
  title: lockoutGuide.title,
  description: lockoutGuide.description,
  alternates: {
    canonical: lockoutGuide.href,
  },
  openGraph: {
    title: lockoutGuide.title,
    description: lockoutGuide.description,
    url: lockoutGuide.href,
  },
  twitter: {
    title: lockoutGuide.title,
    description: lockoutGuide.description,
  },
};

export default function CarLockoutServiceOrlandoPage() {
  return <LockoutGuidePage />;
}
