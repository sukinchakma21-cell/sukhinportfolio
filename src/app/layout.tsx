import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import ProgressBar from "@/components/shared/progress/Progressbar";
import { ThemeProvider } from "@/provider/Themeprovider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sukhin Chakma | Home",
  description: "Sukhin Chakma Portfolio",
  icons: {
    icon: "/fav.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Suspense fallback={null}>
          <ProgressBar />
        </Suspense>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

/* hero section er title ta ager site er tile hobe. and text soto hobe. - done
hero te image er jaigai ager image ta asbe - done

hero section er heighe resposive hobe - done


contact er 
email me -> email - done
whatspapp/call -> call bad jabe ar whatspap er icon hobe
form bad jabe, whatapp likh hobe



why business true me -> space kombe and card er size gula akto kombe and image er size - done


helping brands dominate -> heigh fixed hobe. responsive. - done



home page er service e see more e click korle service page er akdom last e jay, eita milate hobe service page er data niye.



footer e wahtsapp er icon asbe social e. - done
footer er details real data hobe. - done






about page image ta soto size hobe. - done
0-50k -> 0-10k - done


faq section akta add hobe

theme on/off syetem thakbe
*/
