import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ayesha Online Poient | Your Trusted Digital Partner",
  description: "Reliable online services, digital solutions and customer support from Ayesha Online Poient.",
  keywords: ["Ayesha Online Poient", "online services", "digital solutions", "Bangladesh"],
  openGraph: {
    title: "Ayesha Online Poient",
    description: "Your Trusted Digital Partner",
    images: ["/storefront.webp"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
