import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Minha VLT",
  description: "Protótipo navegável do aplicativo Minha VLT",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
