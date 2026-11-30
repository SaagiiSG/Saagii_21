import type { Metadata } from "next";
import "../style.css";

export const metadata: Metadata = {
  title: "Saagii_21",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="w-full h-auto overflow-x-hidden" style={{ backgroundColor: "#f7f5f0" }}>
        {children}
      </body>
    </html>
  );
}
