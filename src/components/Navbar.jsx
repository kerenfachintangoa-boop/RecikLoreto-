import { useState } from 'react'
import { Leaf, MapPin, Menu, ShieldAlert, Truck, Users, X } from 'lucide-react'

export default function Navbar({
  cuadrillaMode,
  onToggleCuadrilla,
  criticalCount,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = (sectionId, enableCuadrilla = false) => {
    if (enableCuadrilla) {
      onToggleCuadrilla(true)
    }
    setMobileOpen(false)
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-200/80 bg-[#fbfaf5]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="flex items-center gap-2.5 text-emerald-950 transition hover:opacity-90"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-700 to-teal-600 text-white shadow-md shadow-emerald-900/15">
            <Leaf className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="font-display block text-lg font-extrabold tracking-tight text-emerald-950">
              Recik<span className="text-emerald-600">Loreto</span>
            </span>
            <span className="block text-[11px] font-semibold tracking-wide text-teal-700">
              Iquitos · Ríos y Calles Vivas
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          <button
            type="button"
            onClick={() => handleNavClick('mapa-iquitos')}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-100/70"
          >
            <MapPin className="h-4 w-4 text-emerald-600" />
            Mapa de Reportes
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('cuadrilla-panel', true)}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-100/70"
          >
            <Truck className="h-4 w-4 text-amber-600" />
            Cuadrillas
            {criticalCount > 0 && (
              <span className="ml-0.5 inline-flex items-center rounded-full bg-red-600 px-1.5 py-0.5 text-[11px] font-bold text-white">
                {criticalCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('voluntariado')}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-100/70"
          >
            <Users className="h-4 w-4 text-teal-600" />
            Voluntariado y PET
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const next = !cuadrillaMode
              onToggleCuadrilla(next)
              if (next) {
                const el = document.getElementById('cuadrilla-panel')
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
            }}
            className={`hidden items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold shadow-sm transition sm:inline-flex ${
              cuadrillaMode
                ? 'border-amber-400 bg-amber-500 text-emerald-950 hover:bg-amber-400'
                : 'border-emerald-300 bg-white text-emerald-900 hover:bg-emerald-50'
            }`}
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>{cuadrillaMode ? 'Modo Cuadrilla: ACTIVO' : 'Modo Cuadrilla'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-emerald-200 bg-white p-2 text-emerald-900 md:hidden"
            aria-label="Abrir menú"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-emerald-100 bg-[#fbfaf5] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => handleNavClick('mapa-iquitos')}
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-emerald-900 hover:bg-emerald-100/70"
            >
              <MapPin className="h-4 w-4 text-emerald-600" />
              Mapa de Reportes en Iquitos
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('cuadrilla-panel', true)}
              className="flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-emerald-900 hover:bg-emerald-100/70"
            >
              <span className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-amber-600" />
                Modo Cuadrilla Recolectora
              </span>
              {criticalCount > 0 && (
                <span className="rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">
                  {criticalCount} urgentes
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('voluntariado')}
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-emerald-900 hover:bg-emerald-100/70"
            >
              <Users className="h-4 w-4 text-teal-600" />
              Voluntariado Juvenil y PET
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
