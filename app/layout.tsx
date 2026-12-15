import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Calvin Institute of Technology | God's People for God's Glory",
  icons: {
    icon: [
      { url: "/brand/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/brand/apple-touch-icon-180.png", sizes: "180x180", type: "image/png" },
    ],
  },
  description:
    "A controlled research prototype of the Calvin Institute of Technology public website. Not for production.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-paper text-ink">{children}</body>
    </html>
  );
}
