import { useEffect, useRef, useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  Droplets,
  HeartHandshake,
  Recycle,
  Sparkles,
  Truck,
  Users,
} from 'lucide-react'

function AnimatedCounter({ value, suffix = '' }) {
  const [displayValue, setDisplayValue] = useState(0)
  const previousRef = useRef(0)

  useEffect(() => {
    const start = previousRef.current
    const end = value
    const duration = 850
    let startTime = null
    let frameId = null

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(start + (end - start) * eased)
      setDisplayValue(current)
      if (progress < 1) {
        frameId = requestAnimationFrame(step)
      } else {
        previousRef.current = end
      }
    }

    frameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frameId)
  }, [value])

  return (
    <span>
      {displayValue.toLocaleString('es-PE')}
      {suffix}
    </span>
  )
}

export default function HeroSection({
  cleanPointsCount,
  petBottlesCount,
  activeVolunteersCount,
  criticalCount,
  onQuickReport,
  onGoVolunteer,
  onEnableCuadrilla,
}) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-emerald-200/70 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 text-white"
    >
      {/* Decorative Amazonian river & canopy glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-amber-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-16 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-800/60 px-3.5 py-1.5 text-xs font-semibold text-emerald-100 backdrop-blur-sm">
              <Droplets className="h-3.5 w-3.5 text-cyan-300" />
              <span>Defendiendo el Nanay, el Itaya y el Amazonas · Iquitos, Perú</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              ¡Cuidemos nuestra selva desde cada esquina de{' '}
              <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-emerald-300 bg-clip-text text-transparent">
                Iquitos y Loreto!
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-emerald-100/90 sm:text-lg">
              RecikLoreto conecta en tiempo real a vecinos, cuadrillas de limpieza pública y
              jóvenes voluntarios para alertar puntos críticos de basura, agilizar rutas de
              recolección y rescatar botellas PET antes de que lleguen a nuestros ríos.
            </p>

            {/* Quick Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onQuickReport}
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 px-5 py-3.5 text-sm font-extrabold text-emerald-950 shadow-lg shadow-amber-950/30 transition hover:-translate-y-0.5 hover:from-amber-300 hover:to-orange-300"
              >
                <AlertTriangle className="h-4 w-4" />
                Reportar Basura
              </button>

              <button
                type="button"
                onClick={onGoVolunteer}
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-emerald-300/40 bg-emerald-800/70 px-5 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-emerald-700"
              >
                <HeartHandshake className="h-4 w-4 text-emerald-300" />
                Soy Voluntario
              </button>

              <button
                type="button"
                onClick={onEnableCuadrilla}
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-cyan-300/40 bg-cyan-950/60 px-5 py-3.5 text-sm font-bold text-cyan-100 backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-cyan-900/80"
              >
                <Truck className="h-4 w-4 text-cyan-300" />
                Modo Cuadrilla
                {criticalCount > 0 && (
                  <span className="rounded-full bg-red-500 px-2 py-0.5 text-[11px] font-extrabold text-white">
                    {criticalCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Live Impact Counters Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-emerald-400/25 bg-white/10 p-5 shadow-2xl backdrop-blur-md sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  <span className="text-xs font-bold tracking-wider text-emerald-200 uppercase">
                    Impacto en Vivo · Loreto
                  </span>
                </div>
                <Sparkles className="h-4 w-4 text-amber-300" />
              </div>

              <div className="grid gap-3.5">
                <div className="flex items-center justify-between rounded-2xl border border-emerald-300/20 bg-emerald-950/55 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-emerald-200/85">
                        Puntos limpios recuperados
                      </p>
                      <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                        <AnimatedCounter value={cleanPointsCount} />
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-200">
                    +100% vida
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-amber-300/20 bg-emerald-950/55 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300">
                      <Recycle className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-emerald-200/85">
                        Botellas PET rescatadas
                      </p>
                      <p className="font-display text-2xl font-extrabold text-amber-300 sm:text-3xl">
                        <AnimatedCounter value={petBottlesCount} />
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-amber-400/20 px-2.5 py-1 text-[11px] font-bold text-amber-200">
                    ~{Math.round(petBottlesCount / 35)} kg
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-cyan-300/20 bg-emerald-950/55 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/20 text-cyan-300">
                      <Users className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-emerald-200/85">
                        Voluntarios activos en Loreto
                      </p>
                      <p className="font-display text-2xl font-extrabold text-cyan-200 sm:text-3xl">
                        <AnimatedCounter value={activeVolunteersCount} />
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-cyan-400/20 px-2.5 py-1 text-[11px] font-bold text-cyan-100">
                    UNAP · CNI · Barrios
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
