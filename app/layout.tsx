import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orbitz Plumbing Service | Leak & Plumbing Repairs",
  description:
    "Get help with plumbing leaks, pipe repairs, drains, water heaters, and fixtures for your home or small business.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
