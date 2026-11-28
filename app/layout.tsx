import "./globals.css";

export const metadata = {
  title: "Kuroma Shop",
  description: "ร้านค้าดิจิทัล Kuroma Shop",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
