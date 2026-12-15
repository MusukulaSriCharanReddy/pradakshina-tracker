import type { Metadata, Viewport } from "next";
// Fonts are bundled with the app (no Google Fonts call), so the app stays private and works offline.
// Mukta: Indian humanist face for the interface.
// Tiro Devanagari Sanskrit: Sanskrit verses + full IAST letters for the Roman-script Telugu lines.
// Cinzel: carved-stone capitals for headings and buttons.
import "@fontsource/mukta/400.css";
import "@fontsource/mukta/500.css";
import "@fontsource/mukta/600.css";
import "@fontsource/mukta/700.css";
import "@fontsource/tiro-devanagari-sanskrit/400.css";
import "@fontsource/tiro-devanagari-sanskrit/400-italic.css";
import "@fontsource/cinzel/500.css";
import "@fontsource/cinzel/700.css";
import "./globals.css";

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
    <html lang="en" className="h-full">
      <body className="min-h-full bg-ivory text-charcoal antialiased selection:bg-sandstone">
        {children}
      </body>
    </html>
  );
}
