import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader, SiteFooter } from "../components/site";
import { Analytics } from "../components/analytics";
import { PreferencesProvider } from "../components/preferences";
import { AuthProvider } from "../components/auth-provider";
import { FloatingTestimonials } from "../components/floating-testimonials";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Halaman yang Anda cari tidak ditemukan atau telah dipindahkan.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Terjadi kendala saat memuat halaman
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Silakan muat ulang halaman atau kembali ke beranda.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Muat Ulang
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Ke Beranda
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "Jasa Bayar & Jasa Convert PayPal Terpercaya — JasaTopPay",
      },
      {
        name: "description",
        content:
          "Layanan Jasa Bayar belanja website luar negeri dan Jasa Convert saldo PayPal ke Rupiah terpercaya. Cair via BCA, Mandiri, BNI, BRI, DANA, OVO, GoPay, ShopeePay. Proses 5–15 menit.",
      },
      {
        name: "keywords",
        content:
          "jasa bayar, jasa bayar paypal, jasa bayar belanja luar negeri, jasa convert paypal, convert paypal ke rupiah, cairkan saldo paypal, jasatoppay, done cogel",
      },
      { name: "author", content: "JasaTopPay (Done Cogel)" },
      { property: "og:site_name", content: "JasaTopPay — Done Cogel" },
      {
        property: "og:title",
        content: "Jasa Bayar & Jasa Convert PayPal Terpercaya — JasaTopPay",
      },
      {
        property: "og:description",
        content:
          "Jasa bayar belanja website luar negeri dan jasa convert saldo PayPal ke Rupiah lewat bank lokal & e-wallet Indonesia.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "name": "JasaTopPay",
    "alternateName": ["Done Cogel", "TransferCepat"],
    "url": "https://jasatoppay.com",
    "logo": "https://jasatoppay.com/favicon.svg",
    "description":
      "Layanan Jasa Bayar belanja website luar negeri dan Jasa Convert saldo PayPal ke Rupiah di Indonesia melalui bank lokal dan e-wallet.",
    "telephone": "+6288274325328",
    "email": "support@donecogel.com",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "08:00",
        "closes": "22:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Sunday",
        "opens": "10:00",
        "closes": "20:00",
      },
    ],
    "priceRange": "$$",
    "areaServed": { "@type": "Country", "name": "Indonesia" },
    "paymentAccepted": "Bank Transfer, BCA, Mandiri, BNI, BRI, DANA, GoPay, OVO, ShopeePay",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Layanan Jasa Bayar & Jasa Convert PayPal JasaTopPay",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Jasa Bayar Belanja Website Luar Negeri",
            "url": "https://jasatoppay.com/jasa-bayar",
            "description": "Pembayaran belanja eBay, Amazon, langganan aplikasi, kursus online, dan invoice luar negeri via PayPal.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Jasa Convert PayPal ke Rupiah",
            "url": "https://jasatoppay.com/convert",
            "description": "Pencairan saldo PayPal ke rekening bank lokal dan e-wallet Indonesia.",
          },
        },
      ],
    },
  };

  return (
    <html lang="id">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <PreferencesProvider>
        <AuthProvider>
          <div className="site-backdrop" aria-hidden="true"><span /><span /><span /></div>
          <SiteHeader />
          <Analytics />
          <Outlet />
          <SiteFooter />
          <FloatingTestimonials />
        </AuthProvider>
      </PreferencesProvider>
    </QueryClientProvider>
  );
}
