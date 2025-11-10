import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/app.header";
import styles from "./page.module.css";
import Footer from "@/components/app.footer";
import Navbar from "@/components/app.navbar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <Header />
        <div className={styles.page}>
          <main className={`${styles.main} ${styles.red} `}>
            {children}
          </main>
        </div>
        <Footer />

      </body>
    </html >
  );
}
