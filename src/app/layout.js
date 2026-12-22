import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingChat from "@/components/FloatingChat";
import PopupForm from "@/components/PopupForm";
import { JsonLd } from "@/components/Sections";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { organizationSchema, websiteSchema } from "@/lib/schema";

const GA_ID = "G-Q3N1DGH855"; // Google Analytics 4
const GTM_ID = "GTM-W36KKCFM"; // Google Tag Manager

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HB Packaging - Top Blister Packaging Manufacturer and Supplier in India",
  },
  description:
    "HB Packaging is a trusted Blister Packaging Manufacturer and Supplier in India, offering durable, affordable, and customized packaging solutions. Contact us today!",
  keywords: [
    "HB Packaging",
    "Blister Packaging Manufacturer",
    "Blister Packaging Supplier",
  ],
  icons: {
    icon: "/logo.png"
  },
  verification: {
    google: "1Z4HmVLhuN3FOj-80RtQkDdlcgWlaVVwZ46n05TfCpM",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-US" className="antialiased">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingChat />
        <PopupForm />
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
        {/* Google Analytics 4 */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>

        {/* Google Tag Manager (official snippet: sends the gtm.js start event, then loads the container) */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
            var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
            j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
