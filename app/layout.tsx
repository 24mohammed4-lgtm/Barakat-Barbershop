import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "لمسة فن | LAMSET FAN",
  description: "الحجز الإلكتروني وبرنامج الولاء — بغداد، الحسينية",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
