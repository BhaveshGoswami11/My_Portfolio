import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { ClientLayout } from "@/components/client-layout";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Bhavesh Goswami | Software Engineer",
  description:
    "Software Engineer with 2+ years of experience building scalable, enterprise-grade web applications using React.js and modern frontend technologies. Skilled in responsive design, state management, and user interface development.",
  keywords: [
    "Frontend Developer",
    "React Developer",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Web Development",
    "UI/UX",
    "Bhavesh Goswami",
  ],
  authors: [{ name: "Bhavesh Goswami" }],
  creator: "Bhavesh Goswami",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://bhavesh-goswami-portfolio-personalized.vercel.app",
    title: "Bhavesh Goswami | Software Engineer",
    description:
      "Software Engineer with 2+ years of experience building scalable, enterprise-grade web applications.",
    siteName: "Bhavesh Goswami Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhavesh Goswami | Software Engineer",
    description:
      "Software Engineer with 2+ years of experience building scalable, enterprise-grade web applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.variable}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ClientLayout>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </ClientLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}

