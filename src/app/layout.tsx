import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Canton & Daml for EVM Auditors",
  description:
    "Interactive daily course on Canton Network architecture and Daml smart contract auditing for Solidity auditors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#fafafa] text-neutral-900 antialiased selection:bg-sky-100 selection:text-sky-950">
        {children}
      </body>
    </html>
  );
}
