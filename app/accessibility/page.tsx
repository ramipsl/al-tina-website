import type { Metadata } from "next";

import { LegalPlaceholder } from "@/components/sections/LegalPlaceholder";

export const metadata: Metadata = {
  title: "Accessibility",
  robots: { index: false, follow: true },
};

export default function AccessibilityPage() {
  return <LegalPlaceholder label="Accessibility" title="Accessibility" />;
}
