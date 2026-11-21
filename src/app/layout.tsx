import type { Metadata } from "next";
import { Red_Hat_Text, Instrument_Sans, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const redHatText = Red_Hat_Text({
  variable: "--font-red-hat-text",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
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

export const metadata: Metadata = {
  title: "Alvin Satria Ghaza — DevOps & Computer Engineering Portfolio",
  description:
    "Personal portfolio of Alvin Satria Ghaza, Computer Engineering student at Politeknik Negeri Padang focusing on DevOps, Cloud Infrastructure, Linux Automation, and Software Engineering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${redHatText.variable} ${instrumentSans.variable} ${sourceCodePro.variable} scroll-smooth`}
    >
      <body className="bg-[#191C20] text-[#F7F8FA] font-body antialiased selection:bg-[#4F8CFF] selection:text-[#191C20] min-h-screen">
        {children}
      </body>
    </html>
  );
}

