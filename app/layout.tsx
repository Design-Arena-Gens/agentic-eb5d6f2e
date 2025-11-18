import type { Metadata } from "next";
import { Cinzel, Outfit, Noto_Serif_Malayalam } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "600", "700"],
  display: "swap"
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap"
});

const malayalam = Noto_Serif_Malayalam({
  subsets: ["latin", "malayalam"],
  variable: "--font-noto-malayalam",
  weight: ["400", "600", "700"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Vadakkumpuram Vishnumaya Temple",
  description: "A divine digital sanctum for Vadakkumpuram Vishnumaya Kuttichathan Temple, offering pooja guidance, darshan bookings, and mystical experiences.",
  keywords: [
    "Vadakkumpuram Vishnumaya Temple",
    "Kuttichathan",
    "Temple Pooja Booking",
    "Divine Protection",
    "Kerala Temple"
  ],
  openGraph: {
    title: "Vadakkumpuram Vishnumaya Temple",
    description: "Experience the mystical power of Vishnumaya and Kuttichathan. Book poojas, seek blessings, and explore temple rituals.",
    url: "https://agentic-eb5d6f2e.vercel.app",
    type: "website"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${outfit.variable} ${malayalam.variable}`}
      suppressHydrationWarning
    >
      <body className="noise-overlay relative min-h-screen overflow-x-hidden">
        <div className="fixed inset-0 -z-10 bg-temple-obsidian"></div>
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] h-[60vw] w-[60vw] rounded-full bg-temple-crimson/25 blur-[120px]"></div>
          <div className="absolute bottom-[-15%] right-[-10%] h-[55vw] w-[55vw] rounded-full bg-temple-gold/20 blur-[140px]"></div>
        </div>
        <div className="relative z-10 min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
