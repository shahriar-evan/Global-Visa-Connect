import { Gabarito, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { MoneyProvider } from "@/lib/money";

const display = Gabarito({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700", "800"],
  display: "swap",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// This site's content (countries, universities, fees) is managed live in
// Firestore via the admin dashboard, so every page should fetch fresh data
// on each request rather than being statically generated at build time.
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Global Visa Connect | Education Visa Consultancy",
  description:
    "Compare university fees by country, save a shortlist and apply. Study abroad and visa guidance for students from Bangladesh.",
};

export const viewport = { themeColor: "#bfe0f5" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <AuthProvider>
          <MoneyProvider>{children}</MoneyProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
