import { Droplets, Heart, Leaf } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-emerald-200 bg-emerald-950 text-emerald-100">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-800 text-amber-300">
            <Leaf className="h-5 w-5" />
          </span>
          <div>
            <p className="font-display text-sm font-extrabold text-white">
              RecikLoreto · Iquitos, Perú
            </p>
            <p className="text-xs text-emerald-300/85">
              Plataforma comunitaria por calles limpias y ríos amazónicos sin plástico.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-emerald-200">
          <span className="inline-flex items-center gap-1">
            <Droplets className="h-3.5 w-3.5 text-cyan-300" />
            Nanay · Itaya · Amazonas
          </span>
          <span className="inline-flex items-center gap-1">
            Hecho con <Heart className="h-3.5 w-3.5 text-red-400" /> en Loreto
          </span>
        </div>
      </div>
    </footer>
  )
}
