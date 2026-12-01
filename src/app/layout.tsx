import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eizora Content Studio",
  description: "Research, create and optimize content with Eizora Content Studio.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
