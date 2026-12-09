import type { Metadata, Viewport } from "next";
import { Lato } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FooterHeight from "@/components/FooterHeight";
import RevealObserver from "@/components/RevealObserver";
import ScrollFx from "@/components/ScrollFx";
import "./globals.css";

const lato = Lato({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Inner Yoga Training | Yoga Teacher Training in Ubud, Bali",
    template: "%s | Inner Yoga Training",
  },
  description:
    "Small-group Yoga Alliance teacher trainings in Ubud, Bali since 2017. 200 Hour Vinyasa and Yin, 100 Hour Yin and 300 Hour Advanced, all-inclusive at Azadi Retreat.",
};

export const viewport: Viewport = { themeColor: "#f4efe5", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={lato.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Reveal styles only hide content once JS is running */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-forest focus:px-4 focus:py-2 focus:text-cream">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FooterHeight />
        <RevealObserver />
        <ScrollFx />
      </body>
    </html>
  );
}
