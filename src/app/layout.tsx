import { RFMProvider } from "@/context/RFMContext";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <RFMProvider>{children}</RFMProvider>
      </body>
    </html>
  );
}
