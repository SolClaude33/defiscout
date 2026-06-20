import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Grain from "@/components/Grain";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const SITE = "https://defiscout.xyz";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "DefiScout · The best DeFi yield, scouted live",
  description:
    "Ask the agent for any pair and it ranks the top pool yields across Uniswap and PancakeSwap on Base, BSC and Ethereum. Live on-chain data.",
  keywords: [
    "DeFi", "yield", "APR", "pools", "Uniswap", "PancakeSwap",
    "BSC", "Base", "Ethereum", "AI agent", "on-chain",
  ],
  openGraph: {
    title: "DefiScout · The best DeFi yield, scouted live",
    description:
      "The agent that scouts the best pool yields across Uniswap and PancakeSwap on Base, BSC and Ethereum.",
    url: SITE,
    siteName: "DefiScout",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DefiScout · The best DeFi yield, scouted live",
    description:
      "The agent that scouts the best DeFi pool yields, on-chain and live.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body>
        {children}
        <Grain />
      </body>
    </html>
  );
}
