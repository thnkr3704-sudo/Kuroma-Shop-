import "./globals.css";
import type { Metadata } from "next";
export const metadata:Metadata={title:"Kuroma Shop | Digital Store",description:"ร้านค้าดิจิทัล Kuroma Shop"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="th"><body>{children}</body></html>}
