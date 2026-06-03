import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Himalaya Tibetan Momo: Authentic Nepalese & Tibetan Cuisine in Nyack, NY',
  description: 'Experience authentic Tibetan and Nepalese flavors at Himalaya Tibetan Momo in Nyack, NY. Indulge in juicy momos, comforting noodle dishes, and gracious service with a 4.9-star rating. Order online or visit us!',
  keywords: ["Himalaya Tibetan Momo, Tibetan food Nyack, Nepalese cuisine Nyack, momos Nyack, authentic Tibetan restaurant, Nyack restaurants, Himalayan food, best momos, Nyack dining, vegetarian options"],
  openGraph: {
    "title": "Himalaya Tibetan Momo: Authentic Nepalese & Tibetan Cuisine in Nyack, NY",
    "description": "Experience authentic Tibetan and Nepalese flavors at Himalaya Tibetan Momo in Nyack, NY. Indulge in juicy momos, comforting noodle dishes, and gracious service with a 4.9-star rating. Order online or visit us!",
    "url": "https://www.himalayatibetanmomo.com",
    "siteName": "Himalaya Tibetan Momo",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/cups-vegetables-with-statue-peanuts_23-2148382822.jpg",
        "alt": "Delicious Tibetan Momos and Noodle Dishes"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Himalaya Tibetan Momo: Authentic Nepalese & Tibetan Cuisine in Nyack, NY",
    "description": "Experience authentic Tibetan and Nepalese flavors at Himalaya Tibetan Momo in Nyack, NY. Indulge in juicy momos, comforting noodle dishes, and gracious service with a 4.9-star rating. Order online or visit us!",
    "images": [
      "http://img.b2bpic.net/free-photo/cups-vegetables-with-statue-peanuts_23-2148382822.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} ${dmSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
