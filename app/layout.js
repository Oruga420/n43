import "./globals.css";
import { Baloo_2, Nunito } from "next/font/google";

const baloo = Baloo_2({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
});

const nunito = Nunito({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const metadata = {
  title: "Alejandro De La Mora | AI Solutions Architect",
  description:
    "AI Solutions Architect with deep expertise in prototyping and productionizing AI features.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${nunito.className} ${baloo.variable} ${nunito.variable}`}>
        {children}
      </body>
    </html>
  );
}
