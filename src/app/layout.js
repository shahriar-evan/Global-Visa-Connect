import { Fraunces, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

// This site's content (countries, universities, fees) is managed live in
// Firestore via the admin dashboard, so every page should fetch fresh data
// on each request rather than being statically generated at build time.
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Global Visa Connect | Education Visa Consultancy",
  description:
    "Connecting Dreams, Creating Futures. Study abroad in Malta, Lithuania, Greece, Spain, Hungary, USA, UK, Australia and more — with end-to-end visa guidance from Global Visa Connect.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} ${plexMono.variable}`}>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
