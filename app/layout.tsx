import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";

// Premium serif font for elegant headings
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

// Clean sans-serif font for readable body text
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

// SEO Metadata for WE Society
export const metadata: Metadata = {
  title: "Women Entrepreneurs (WE) Society | Empowering Women in Business",
  description: "Join the WE Society. We are building a community where every woman belongs, grows, and shines. Founded by Vaghira Jonnada and Smruthi Sree Sure.",
  keywords: [
    "WE Society",
    "Women Entrepreneurs Society",
    "Women in Business",
    "Women Empowerment",
    "Vizag",
    "Visakhapatnam",
    "MSME Schemes",
    "Women Leadership",
  ],
  openGraph: {
    title: "Women Entrepreneurs (WE) Society",
    description: "Together We Rise, Together We Lead. Empowering women entrepreneurs to show up and shine.",
    url: "https://wesociety.in",
    siteName: "WE Society",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable}`}>
      <body className="font-sans antialiased flex flex-col min-h-screen">
        
        {/* Placeholder for a global Navbar component */}
        {/* <Navbar /> */}

        {/* Main content wrapper */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Placeholder for a global Footer component */}
        {/* <Footer /> */}

      </body>
    </html>
  );
}