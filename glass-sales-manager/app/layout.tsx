import "./globals.css";
import type { Metadata } from "next";
import { Shell } from "@/components/shell";
import { I18nProvider } from "@/lib/i18n";
import { Toast } from "@/components/toast";

export const metadata: Metadata = {
  title: "Glass Sales Manager",
  description: "Monochrome glassmorphism sales management UI (mock data only)",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
  viewport: { width: "device-width", initialScale: 1 },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>
        <a href="#content" className="skip-link">Skip to content</a>
        <I18nProvider>
          <div className="container py-4">
            <Shell>
              <div id="content">{children}</div>
            </Shell>
          </div>
        </I18nProvider>
        <Toast />
      </body>
    </html>
  );
}
