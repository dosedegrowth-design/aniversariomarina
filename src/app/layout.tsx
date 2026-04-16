import type { Metadata } from "next";
import { Quicksand, Pacifico } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const pacifico = Pacifico({
  variable: "--font-pacifico",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Piquenique da Marina - 4 aninhos!",
  description:
    "A Marina vai completar 4 aninhos e queremos celebrar com um lindo piquenique cheio de alegria, brincadeiras e carinho. Confirme sua presenca!",
  openGraph: {
    title: "Piquenique da Marina - 4 aninhos!",
    description:
      "Voce esta convidado(a)! Confirme sua presenca no aniversario da Marina.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${quicksand.variable} ${pacifico.variable}`}>
      <body className="min-h-screen bg-picnic-cream text-foreground font-body antialiased">
        {children}
      </body>
    </html>
  );
}
