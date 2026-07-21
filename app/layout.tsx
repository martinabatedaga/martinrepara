import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});


const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});


export const metadata: Metadata = {

  title: {
    default:
      "Martín Repara | Reparaciones sin secretos",
    template:
      "%s | Martín Repara",
  },


  description:
    "Aprendé a reparar motosierras, desmalezadoras, herramientas eléctricas, electricidad, refrigeración y mucho más con Martín Repara.",


  keywords: [

    "reparación de motosierras",

    "reparar desmalezadora",

    "mecánica de herramientas",

    "motores 2 tiempos",

    "electricidad domiciliaria",

    "refrigeración",

    "herramientas eléctricas",

    "Martín Repara"

  ],


  authors: [
    {
      name:
        "Martín Repara",
    }
  ],


  creator:
    "Martín Repara",


  publisher:
    "Martín Repara",


  metadataBase:
    new URL(
      "https://www.martinrepara.com"
    ),


  openGraph: {

    type:
      "website",

    locale:
      "es_AR",

    siteName:
      "Martín Repara",

    title:
      "Martín Repara | Reparaciones sin secretos",

    description:
      "Reparaciones paso a paso de maquinaria, herramientas, electricidad y equipos del hogar.",


  },


  twitter: {

    card:
      "summary_large_image",

    title:
      "Martín Repara | Reparaciones sin secretos",

    description:
      "Aprendé reparación práctica paso a paso.",

  },


  robots: {

    index:
      true,

    follow:
      true,

  },

};



export default function RootLayout({

  children,

}: Readonly<{

  children: React.ReactNode;

}>) {


  return (

    <html
      lang="es"
      suppressHydrationWarning
    >

      <body

        className={`
          ${inter.variable}
          ${montserrat.variable}
          bg-background
          text-text
          antialiased
        `}

      >

        <Header />

        <main>

          {children}

        </main>


        <Footer />


      </body>

    </html>

  );

}