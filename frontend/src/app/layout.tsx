import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flux Temps - Tableau de Bord Météo & Productivité",
  description: "Dashboard météo et productivité style Momentum",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}