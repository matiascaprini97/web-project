import Link from "next/link";
import { ShoppingBag, ArrowDownRight } from "lucide-react";
import { ProfitabilitySimulator } from "../components/ProfitabilitySimulator";
import { MOCK_SITE_CONFIG } from "../lib/mock-data";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 flex flex-col">
      {/* Navbar provisorio Etapa 1 */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-neutral-200">
        <div className="max-w-6xl mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link
            href="/"
            className="font-bold tracking-tight text-lg text-neutral-950"
          >
            {MOCK_SITE_CONFIG.brandName}
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm text-neutral-600">
            <a href="#simulador" className="hover:text-neutral-950 transition">
              Simulador
            </a>
            <Link href="/admin" className="hover:text-neutral-950 transition">
              Admin
            </Link>
          </nav>

          {/* Botón carrito / tienda (redirige según configuración de Etapa 1 / futura Etapa 2) */}
          <a
            href={MOCK_SITE_CONFIG.shopUrl}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium bg-neutral-900 text-white hover:bg-neutral-800 transition"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Tienda</span>
          </a>
        </div>
      </header>

      {/* Hero corto para ir directo a probar */}
      <main className="flex-1">
        <section className="max-w-6xl mx-auto pt-12 pb-4 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-neutral-500">
              Etapa 1 — Web Oficial & Simulador
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-neutral-950">
              {MOCK_SITE_CONFIG.tagline}
            </h1>
            <div className="pt-2">
              <a
                href="#simulador"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
              >
                Ir directo a configurar tu estudio
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Simulador interactivo */}
        <ProfitabilitySimulator />
      </main>

      {/* Footer mínimo */}
      <footer className="border-t border-neutral-200 bg-white py-6 px-4 sm:px-6 lg:px-8 text-xs text-neutral-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} {MOCK_SITE_CONFIG.brandName}. Borrador de desarrollo.</span>
          <Link href="/admin" className="hover:text-neutral-800 underline">
            Acceso Panel Admin
          </Link>
        </div>
      </footer>
    </div>
  );
}