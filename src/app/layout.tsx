import type { Metadata, Viewport } from "next";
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
  themeColor: "#F7F1E6",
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
