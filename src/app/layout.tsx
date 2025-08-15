import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "AI Chat",
  description: "Chat powered by OpenAI",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
