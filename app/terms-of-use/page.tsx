import type { Metadata } from "next";

import { LegalPlaceholder } from "@/components/sections/LegalPlaceholder";

export const metadata: Metadata = {
  title: "Terms of Use",
  robots: { index: false, follow: true },
};

export default function TermsOfUsePage() {
  return <LegalPlaceholder label="Terms of Use" title="Terms of Use" />;
}
