import type { Metadata, Viewport } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import { Toaster } from "sonner";
import { CartProvider } from "@/lib/cart";
import DiscountPopup from "@/components/discount-popup";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Veste Copa — A camisa que carrega a história",
  description:
    "Camisas oficiais e retrô da Seleção Brasileira. Curadoria, autenticidade e frete grátis pra todo o Brasil. Veste a camisa, sente a copa.",
  openGraph: {
    title: "Veste Copa — A camisa que carrega a história",
    description:
      "Camisas oficiais e retrô da Seleção Brasileira. Curadoria, autenticidade e frete grátis.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1F17",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${bebas.variable}`}>
      <body className="min-h-screen bg-stadium text-cream font-body antialiased">
        <CartProvider>
          {children}
          <DiscountPopup />
          <Toaster
            position="top-center"
            theme="dark"
            toastOptions={{
              style: {
                background: "#14352A",
                color: "#F5F1E6",
                border: "1px solid #1E4A38",
              },
            }}
          />
        </CartProvider>
      </body>
    </html>
  );
}
