import type { Metadata } from "next";
import { BRAND, brandTitle } from "@/lib/branding";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: brandTitle("Headless API"),
  description: BRAND.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
