import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Klippy — Offline Money Manager untuk Android",
  description:
    "Catat mutasi bank dari screenshot maupun PDF laporan mutasi (termasuk ber-password) secara 100% offline di HP. Tanpa server cloud, tanpa akun.",
  openGraph: {
    title: "Klippy — Catat mutasi bank tanpa server, tanpa ribet.",
    description:
      "Offline money manager untuk Android. Scan screenshot dan import PDF mutasi bank ber-password 100% lokal dengan SQLite.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="font-[system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,'Helvetica_Neue',Arial,sans-serif] antialiased">
        {children}
      </body>
    </html>
  );
}
