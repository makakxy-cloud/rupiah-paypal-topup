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
        title: "TransferCepat — Jasa Top Up Saldo PayPal Rate Rp 18.500",
      },
      {
        name: "description",
        content:
          "Jasa top up saldo PayPal dengan rate Rp 18.500 per USD. Bayar lewat bank lokal atau e-wallet, saldo masuk ke PayPal Anda dalam 5–15 menit. Terpercaya sejak 2018.",
      },
      {
        name: "keywords",
        content:
          "top up paypal, jasa top up paypal, top up saldo paypal, isi saldo paypal, beli saldo paypal, jasa isi saldo paypal, top up paypal via dana, top up paypal via bca, rate top up paypal, transfercepat, done cogel",
      },
      { name: "author", content: "TransferCepat by Done Cogel" },
      { property: "og:site_name", content: "TransferCepat" },
      {
        property: "og:title",
        content: "TransferCepat — Jasa Top Up Saldo PayPal",
      },
      {
        property: "og:description",
        content:
          "Top up saldo PayPal dengan rate Rp 18.500 per USD. Bayar pakai bank lokal atau e-wallet, terpercaya sejak 2018.",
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
  // Schema.org Structured Data Resmi untuk Mesin Pencari Google
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "name": "TransferCepat",
    "alternateName": "Done Cogel",
    "url": "https://transfercepat.com",
    "logo": "https://transfercepat.com/favicon.svg",
    "sameAs": ["https://t.me/paypaldonecogel"],
    "description":
      "Jasa top up saldo PayPal di Indonesia dengan rate Rp 18.500 per USD. Pembayaran lewat bank lokal dan dompet digital.",
    "telephone": "+6288274325328",
    "openingHours": "Mo-Su 00:00-24:00",
    "priceRange": "$$",
    "areaServed": "ID",
    "paymentAccepted": "Bank Transfer, DANA, GoPay, OVO, ShopeePay",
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
