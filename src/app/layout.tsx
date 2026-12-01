import type { Metadata, Viewport } from "next";
import { Mukta, Tiro_Devanagari_Sanskrit } from "next/font/google";
import "./globals.css";

// Mukta: an Indian humanist face for the interface. Tiro Devanagari Sanskrit: made for Sanskrit verses.
const mukta = Mukta({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin", "devanagari"],
  variable: "--font-mukta",
  display: "swap",
});

const tiro = Tiro_Devanagari_Sanskrit({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin", "devanagari"],
  variable: "--font-tiro",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pradakshina — Temple Round Counter",
  description:
    "A quiet companion for temple pradakshina. Walk your rounds; the count, a temple bell and a new shloka keep you company.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#A3311F",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`h-full ${mukta.variable} ${tiro.variable}`}>
      <body className="min-h-full bg-ivory text-charcoal antialiased selection:bg-sandstone">
        {children}
      </body>
    </html>
  );
}
