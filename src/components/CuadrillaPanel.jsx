import {
  AlertOctagon,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react'
import { REPORT_STATUS } from '../data/iquitosData'

const PRIORITY_ORDER = {
  critical: 0,
  in_progress: 1,
  clean: 2,
}

export default function CuadrillaPanel({
  cuadrillaMode,
  onToggleCuadrilla,
  reports,
  onUpdateStatus,
  onLocateOnMap,
}) {
  const sortedReports = [...reports].sort((a, b) => {
    const statusDiff = PRIORITY_ORDER[a.status] - PRIORITY_ORDER[b.status]
    if (statusDiff !== 0) return statusDiff
    return (b.priorityScore || 0) - (a.priorityScore || 0)
  })

  const urgentCount = reports.filter((r) => r.status === 'critical').length
  const inProgressCount = reports.filter((r) => r.status === 'in_progress').length
  const cleanCount = reports.filter((r) => r.status === 'clean').length

  return (
    <section
      id="cuadrilla-panel"
      className={`border-y transition-colors ${
        cuadrillaMode
          ? 'border-amber-300 bg-gradient-to-b from-amber-50/90 via-[#fbfaf5] to-emerald-50/50'
          : 'border-emerald-200/70 bg-emerald-50/40'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 rounded-3xl border border-emerald-200 bg-white p-5 shadow-lg shadow-emerald-950/5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-4">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-sm ${
                cuadrillaMode
                  ? 'bg-amber-400 text-emerald-950'
                  : 'bg-emerald-900 text-amber-300'
              }`}
            >
              <Truck className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-xl font-extrabold text-emerald-950 sm:text-2xl">
                  Modo Cuadrilla — Limpieza Pública Iquitos
                </h2>
                {cuadrillaMode && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-extrabold text-amber-900 ring-1 ring-amber-300">
                    <Sparkles className="h-3 w-3" />
                    Panel Operativo Activo
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-emerald-800/85">
                Prioridad automática de puntos críticos, ruta directa en Google Maps y
                cierre inmediato con un toque para actualizar el mapa de toda la ciudad.
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={cuadrillaMode}
            onClick={() => onToggleCuadrilla(!cuadrillaMode)}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-extrabold shadow-sm transition ${
              cuadrillaMode
                ? 'border-amber-400 bg-amber-400 text-emerald-950 hover:bg-amber-300'
                : 'border-emerald-300 bg-emerald-900 text-white hover:bg-emerald-800'
            }`}
          >
            <span>{cuadrillaMode ? 'Ocultar detalle operativo' : 'Activar Modo Cuadrilla'}</span>
            <span
              className={`flex h-6 w-11 items-center rounded-full p-0.5 transition ${
                cuadrillaMode ? 'bg-emerald-950' : 'bg-emerald-700'
              }`}
            >
              <span
                className={`h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  cuadrillaMode ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </span>
          </button>
        </div>

        {/* Summary KPI Strip */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex items-center justify-between rounded-2xl border border-red-200 bg-white px-4 py-3 shadow-sm">
            <div className="flex items-center gap-2.5">
              <AlertOctagon className="h-5 w-5 text-red-600" />
              <span className="text-sm font-bold text-emerald-950">Alertas urgentes</span>
            </div>
            <span className="font-display text-2xl font-extrabold text-red-600">
              {urgentCount}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-amber-200 bg-white px-4 py-3 shadow-sm">
            <div className="flex items-center gap-2.5">
              <Clock className="h-5 w-5 text-amber-600" />
              <span className="text-sm font-bold text-emerald-950">En atención</span>
            </div>
            <span className="font-display text-2xl font-extrabold text-amber-600">
              {inProgressCount}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-white px-4 py-3 shadow-sm">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
              <span className="text-sm font-bold text-emerald-950">Limpiados hoy</span>
            </div>
            <span className="font-display text-2xl font-extrabold text-emerald-600">
              {cleanCount}
            </span>
          </div>
        </div>

        {/* Prioritized Dispatch Queue */}
        {cuadrillaMode ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {sortedReports.map((report, index) => {
              const statusCfg = REPORT_STATUS[report.status] || REPORT_STATUS.critical
              const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${report.lat},${report.lng}`

              return (
                <article
                  key={report.id}
                  className={`flex flex-col justify-between rounded-3xl border bg-white p-5 shadow-md transition hover:shadow-lg ${
                    report.status === 'critical'
                      ? 'border-red-200 ring-1 ring-red-100'
                      : report.status === 'in_progress'
                        ? 'border-amber-200'
                        : 'border-emerald-200 bg-emerald-50/35'
                  }`}
                >
                  <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-950 text-xs font-extrabold text-white">
                          #{index + 1}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${statusCfg.badgeClass}`}
                        >
                          <span className={`h-2 w-2 rounded-full ${statusCfg.dotClass}`} />
                          {statusCfg.label}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-emerald-700/80">
                        {report.reportedAt}
                      </span>
                    </div>

                    <h3 className="font-display text-base font-extrabold text-emerald-950 sm:text-lg">
                      {report.zone}
                    </h3>

                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs font-semibold text-teal-800">
                      <span className="rounded-md bg-teal-50 px-2 py-0.5 ring-1 ring-teal-200">
                        Distrito: {report.district}
                      </span>
                      <span className="rounded-md bg-emerald-50 px-2 py-0.5 ring-1 ring-emerald-200">
                        {report.wasteType}
                      </span>
                      {report.estimatedBags > 0 && (
                        <span className="rounded-md bg-amber-50 px-2 py-0.5 text-amber-900 ring-1 ring-amber-200">
                          ~{report.estimatedBags} sacos est.
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                      {report.description}
                    </p>

                    <p className="mt-2 text-xs text-slate-500">
                      Reportó: <strong className="text-slate-700">{report.reporter}</strong>
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-emerald-100 pt-4">
                    <a
                      href={googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-sky-300 bg-sky-50 px-3 py-2 text-xs font-extrabold text-sky-900 transition hover:bg-sky-100"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Ruta en Google Maps
                    </a>

                    <button
                      type="button"
                      onClick={() => onLocateOnMap(report.id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs font-bold text-emerald-900 transition hover:bg-emerald-50"
                    >
                      <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                      Ver en mapa
                    </button>

                    {report.status === 'critical' && (
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(report.id, 'in_progress')}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-amber-400 px-3 py-2 text-xs font-extrabold text-emerald-950 transition hover:bg-amber-300"
                      >
                        <Clock className="h-3.5 w-3.5" />
                        En camino
                      </button>
                    )}

                    {report.status !== 'clean' ? (
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(report.id, 'clean')}
                        className="ml-auto inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-emerald-500"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Marcar como Limpiado
                      </button>
                    ) : (
                      <span className="ml-auto inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        Recuperado (+1 punto limpio)
                      </span>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-dashed border-emerald-300 bg-white/80 p-4 sm:flex-row sm:items-center">
            <p className="text-sm font-medium text-emerald-900">
              Hay <strong className="text-red-600">{urgentCount} puntos críticos</strong>{' '}
              esperando atención de cuadrilla en Iquitos (Mercado de Belén, Puerto de
              Nanay, Moronacocha y más).
            </p>
            <button
              type="button"
              onClick={() => onToggleCuadrilla(true)}
              className="cursor-pointer text-xs font-extrabold text-emerald-700 underline underline-offset-4 hover:text-emerald-900"
            >
              Abrir lista priorizada de cuadrilla →
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
