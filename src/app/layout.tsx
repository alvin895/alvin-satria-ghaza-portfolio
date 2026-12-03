import type { Metadata, Viewport } from "next";
import {
  Anton,
  Red_Hat_Text,
  Instrument_Sans,
  Source_Code_Pro,
  Instrument_Serif,
} from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const redHatText = Red_Hat_Text({
  variable: "--font-red-hat-text",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#191C20",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Alvin Satria Ghaza — DevOps & Computer Engineering Portfolio",
  description:
    "Personal portfolio of Alvin Satria Ghaza, Computer Engineering student at Politeknik Negeri Padang specializing in DevOps, Cloud Infrastructure, Linux Automation, and Systems.",
  keywords: [
    "Alvin Satria Ghaza",
    "DevOps",
    "Computer Engineering",
    "Politeknik Negeri Padang",
    "Linux",
    "Docker",
    "Cloud Infrastructure",
    "Portfolio",
  ],
  authors: [{ name: "Alvin Satria Ghaza" }],
  openGraph: {
    title: "Alvin Satria Ghaza — DevOps & Computer Engineering Portfolio",
    description:
      "Personal portfolio of Alvin Satria Ghaza, Computer Engineering student at Politeknik Negeri Padang specializing in DevOps, Cloud Infrastructure, Linux Automation, and Systems.",
    type: "website",
    locale: "id_ID",
    siteName: "Alvin Satria Ghaza Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alvin Satria Ghaza — DevOps & Computer Engineering Portfolio",
    description:
      "Personal portfolio of Alvin Satria Ghaza, Computer Engineering student at Politeknik Negeri Padang specializing in DevOps, Cloud Infrastructure, Linux Automation, and Systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${redHatText.variable} ${instrumentSerif.variable} ${instrumentSans.variable} ${sourceCodePro.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-charcoal text-ivory font-body antialiased selection:bg-orange selection:text-charcoal min-h-screen">
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.dataset.introReady="false"}catch(e){}`,
          }}
        />
        <SmoothScroll />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}

