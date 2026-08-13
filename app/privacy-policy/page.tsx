import type { Metadata } from "next";

import { LegalPlaceholder } from "@/components/sections/LegalPlaceholder";

export const metadata: Metadata = {
  title: "Privacy Policy",
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return <LegalPlaceholder label="Privacy Policy" title="Privacy Policy" />;
}
