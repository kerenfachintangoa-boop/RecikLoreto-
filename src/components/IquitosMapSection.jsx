import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import {
  Camera,
  CheckCircle2,
  Compass,
  Filter,
  ImagePlus,
  MapPin,
  Navigation,
  Send,
  Sparkles,
} from 'lucide-react'
import {
  IQUITOS_CENTER,
  PRESET_ZONES,
  REPORT_STATUS,
  WASTE_TYPES,
} from '../data/iquitosData'

function createSimulatedPhotoDataUrl(zoneLabel) {
  const safeLabel = (zoneLabel || 'Punto de Iquitos').slice(0, 32)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="280" viewBox="0 0 480 280">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0ea5e9"/>
        <stop offset="100%" stop-color="#bae6fd"/>
      </linearGradient>
    </defs>
    <rect width="480" height="175" fill="url(#sky)"/>
    <rect y="175" width="480" height="105" fill="#065f46"/>
    <path d="M0 195 Q120 175 240 195 T480 190 L480 280 L0 280 Z" fill="#0284c7" opacity="0.72"/>
    <rect x="65" y="135" width="38" height="48" rx="6" fill="#dc2626"/>
    <rect x="115" y="142" width="32" height="40" rx="5" fill="#f59e0b"/>
    <circle cx="170" cy="170" r="16" fill="#cbd5e1"/>
    <rect x="24" y="20" width="295" height="38" rx="10" fill="#064e3b" opacity="0.88"/>
    <text x="40" y="44" fill="#ecfdf5" font-family="sans-serif" font-size="14" font-weight="bold">Reporte ciudadano · ${safeLabel}</text>
  </svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

function createMarkerIcon(status, isSelected) {
  const cfg = REPORT_STATUS[status] || REPORT_STATUS.critical
  const ring = isSelected ? '3px solid #0f172a' : '3px solid #ffffff'
  const pulseClass = status === 'critical' ? 'recik-pin-critical' : ''

  return L.divIcon({
    className: 'recik-custom-marker',
    html: `<div class="${pulseClass}" style="
      width: 28px;
      height: 28px;
      border-radius: 9999px;
      background: ${cfg.color};
      border: ${ring};
      box-shadow: 0 6px 14px rgba(0,0,0,0.28);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 12px;
      font-weight: 800;
    ">${status === 'clean' ? '✓' : status === 'in_progress' ? '•' : '!'}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14],
  })
}

const DRAFT_ICON = L.divIcon({
  className: 'recik-draft-marker',
  html: `<div style="
    width: 30px;
    height: 30px;
    border-radius: 9999px;
    background: #0284c7;
    border: 3px solid #fef08a;
    box-shadow: 0 8px 18px rgba(2,132,199,0.45);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 15px;
    font-weight: 800;
  ">+</div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
})

export default function IquitosMapSection({
  reports,
  selectedReportId,
  onSelectReport,
  onAddReport,
  focusReportFormTick,
}) {
  const mapContainerRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersLayerRef = useRef(null)
  const draftMarkerRef = useRef(null)
  const zoneInputRef = useRef(null)

  const [statusFilter, setStatusFilter] = useState('all')
  const [draftCoords, setDraftCoords] = useState({
    lat: PRESET_ZONES[1].lat,
    lng: PRESET_ZONES[1].lng,
  })
  const [zoneName, setZoneName] = useState('')
  const [district, setDistrict] = useState('Iquitos')
  const [wasteType, setWasteType] = useState(WASTE_TYPES[0])
  const [description, setDescription] = useState('')
  const [reporterName, setReporterName] = useState('')
  const [photoPreview, setPhotoPreview] = useState('')
  const [submitBanner, setSubmitBanner] = useState('')

  const visibleReports =
    statusFilter === 'all'
      ? reports
      : reports.filter((rep) => rep.status === statusFilter)

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return

    const map = L.map(mapContainerRef.current, {
      center: IQUITOS_CENTER,
      zoom: 13,
      scrollWheelZoom: true,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap · Iquitos, Loreto',
      maxZoom: 18,
    }).addTo(map)

    const markersLayer = L.layerGroup().addTo(map)
    markersLayerRef.current = markersLayer
    mapInstanceRef.current = map

    map.on('click', (event) => {
      setDraftCoords({
        lat: Number(event.latlng.lat.toFixed(5)),
        lng: Number(event.latlng.lng.toFixed(5)),
      })
    })

    return () => {
      map.remove()
      mapInstanceRef.current = null
      markersLayerRef.current = null
    }
  }, [])

  // Render report markers whenever reports, filter, or selection changes
  useEffect(() => {
    const layer = markersLayerRef.current
    if (!layer) return

    layer.clearLayers()

    visibleReports.forEach((rep) => {
      const cfg = REPORT_STATUS[rep.status] || REPORT_STATUS.critical
      const marker = L.marker([rep.lat, rep.lng], {
        icon: createMarkerIcon(rep.status, rep.id === selectedReportId),
      })

      const popupContainer = document.createElement('div')
      popupContainer.className = 'text-xs text-emerald-950'
      popupContainer.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
          <span style="display:inline-block;padding:2px 8px;border-radius:999px;font-weight:700;font-size:11px;background:${cfg.color}20;color:${cfg.color};">
            ${cfg.label}
          </span>
          <span style="color:#64748b;font-size:11px;">${rep.reportedAt}</span>
        </div>
        <div style="font-weight:800;font-size:13px;margin-bottom:4px;color:#064e3b;">${rep.zone}</div>
        <div style="font-weight:600;color:#0f766e;margin-bottom:4px;">${rep.wasteType}</div>
        <p style="margin:0 0 6px;color:#334155;line-height:1.35;">${rep.description}</p>
        <div style="font-size:11px;color:#475569;">Reportado por: <strong>${rep.reporter}</strong></div>
      `

      if (rep.photoUrl) {
        const img = document.createElement('img')
        img.src = rep.photoUrl
        img.alt = rep.zone
        img.style.cssText =
          'width:100%;height:96px;object-fit:cover;border-radius:10px;margin-top:8px;border:1px solid #d1fae5;'
        popupContainer.appendChild(img)
      }

      marker.bindPopup(popupContainer)
      marker.on('click', () => onSelectReport(rep.id))
      marker.addTo(layer)

      if (rep.id === selectedReportId) {
        marker.openPopup()
      }
    })
  }, [visibleReports, selectedReportId, onSelectReport])

  // Render draft pin on map when selecting location for a new report
  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map) return

    if (draftMarkerRef.current) {
      draftMarkerRef.current.setLatLng([draftCoords.lat, draftCoords.lng])
    } else {
      draftMarkerRef.current = L.marker([draftCoords.lat, draftCoords.lng], {
        icon: DRAFT_ICON,
      })
        .bindTooltip('Ubicación de tu nuevo reporte', { direction: 'top' })
        .addTo(map)
    }
  }, [draftCoords])

  // Focus input when Hero "Reportar Basura" button is clicked
  useEffect(() => {
    if (focusReportFormTick > 0 && zoneInputRef.current) {
      zoneInputRef.current.focus()
    }
  }, [focusReportFormTick])

  const handleSelectPresetZone = (preset) => {
    setDraftCoords({ lat: preset.lat, lng: preset.lng })
    setZoneName(preset.name)
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([preset.lat, preset.lng], 15, { duration: 0.7 })
    }
  }

  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreview(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!zoneName.trim()) return

    const newReport = {
      id: `rep-${Date.now()}`,
      zone: zoneName.trim(),
      district,
      lat: draftCoords.lat,
      lng: draftCoords.lng,
      status: 'critical',
      wasteType,
      description:
        description.trim() ||
        'Punto crítico reportado desde la comunidad RecikLoreto. Requiere recolección.',
      reporter: reporterName.trim() || 'Vecino de Iquitos',
      reportedAt: 'Justo ahora',
      priorityScore: 99,
      estimatedBags: 10,
      photoUrl: photoPreview || undefined,
    }

    onAddReport(newReport)
    setStatusFilter('all')
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([newReport.lat, newReport.lng], 15, {
        duration: 0.7,
      })
    }

    setZoneName('')
    setDescription('')
    setPhotoPreview('')
    setSubmitBanner(`¡Alerta enviada para "${newReport.zone}"! Ya es visible en el mapa.`)
    setTimeout(() => setSubmitBanner(''), 5000)
  }

  const counts = {
    all: reports.length,
    critical: reports.filter((r) => r.status === 'critical').length,
    in_progress: reports.filter((r) => r.status === 'in_progress').length,
    clean: reports.filter((r) => r.status === 'clean').length,
  }

  return (
    <section id="mapa-iquitos" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold tracking-wide text-emerald-800 uppercase">
            <Compass className="h-3.5 w-3.5" />
            Mapa en Vivo · Iquitos y Ríos
          </span>
          <h2 className="font-display mt-2 text-2xl font-extrabold text-emerald-950 sm:text-3xl">
            Mapa Ciudadano de Puntos Críticos
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-emerald-800/85 sm:text-base">
            Explora el estado de calles, mercados y orillas en Iquitos. Haz clic en cualquier
            punto del mapa para ubicar una nueva alerta al instante.
          </p>
        </div>

        {/* Status Filter Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1 text-xs font-bold text-emerald-800">
            <Filter className="h-3.5 w-3.5" />
            Filtrar:
          </span>
          {[
            { id: 'all', label: `Todos (${counts.all})`, active: 'bg-emerald-900 text-white' },
            {
              id: 'critical',
              label: `Crítico (${counts.critical})`,
              active: 'bg-red-600 text-white',
              dot: 'bg-red-600',
            },
            {
              id: 'in_progress',
              label: `En proceso (${counts.in_progress})`,
              active: 'bg-amber-500 text-emerald-950',
              dot: 'bg-amber-500',
            },
            {
              id: 'clean',
              label: `Limpio (${counts.clean})`,
              active: 'bg-emerald-600 text-white',
              dot: 'bg-emerald-600',
            },
          ].map((chip) => {
            const isSelected = statusFilter === chip.id
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setStatusFilter(chip.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                  isSelected
                    ? `${chip.active} border-transparent shadow-sm`
                    : 'border-emerald-200 bg-white text-emerald-900 hover:bg-emerald-50'
                }`}
              >
                {chip.dot && !isSelected && (
                  <span className={`h-2 w-2 rounded-full ${chip.dot}`} />
                )}
                {chip.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Interactive Map Column */}
        <div className="flex flex-col gap-3 lg:col-span-7">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-200 bg-white shadow-xl shadow-emerald-950/5">
            <div
              ref={mapContainerRef}
              className="h-[420px] w-full sm:h-[500px]"
              aria-label="Mapa interactivo de Iquitos"
            />
            {/* Map Legend Floating Pill */}
            <div className="pointer-events-none absolute right-3 bottom-3 left-3 z-[400] flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200/90 bg-white/92 px-3.5 py-2 text-[11px] font-semibold text-emerald-950 shadow-md backdrop-blur-sm">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
                  Crítico urgente
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                  En proceso
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
                  Punto limpio
                </span>
              </div>
              <span className="text-sky-700">
                Pin azul (+) = ubicación de tu nuevo reporte
              </span>
            </div>
          </div>

          {/* Quick Zone Jump Strip */}
          <div className="rounded-2xl border border-emerald-200/80 bg-white p-3.5 shadow-sm">
            <p className="mb-2 text-xs font-bold text-emerald-900">
              Atajo rápido a zonas clave de Iquitos (centra el mapa y fija el pin):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {PRESET_ZONES.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => handleSelectPresetZone(preset)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50/70 px-2.5 py-1 text-[11px] font-semibold text-emerald-900 transition hover:border-emerald-400 hover:bg-emerald-100"
                >
                  <MapPin className="h-3 w-3 text-emerald-600" />
                  {preset.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Citizen Report Form Column */}
        <div className="lg:col-span-5">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-emerald-200 bg-white p-5 shadow-xl shadow-emerald-950/5 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between border-b border-emerald-100 pb-3.5">
              <div>
                <h3 className="font-display text-lg font-extrabold text-emerald-950">
                  Reporte Rápido Vecinal
                </h3>
                <p className="text-xs text-emerald-700">
                  Haz clic en el mapa para ajustar el punto exacto y envía tu alerta.
                </p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <Navigation className="h-5 w-5" />
              </span>
            </div>

            {submitBanner && (
              <div className="mb-4 flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-900">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>{submitBanner}</span>
              </div>
            )}

            <div className="mb-3.5 flex items-center justify-between rounded-xl bg-sky-50 px-3 py-2 text-xs text-sky-900 ring-1 ring-sky-200">
              <span className="font-semibold">Coordenadas seleccionadas:</span>
              <span className="font-mono font-bold">
                {draftCoords.lat.toFixed(4)}, {draftCoords.lng.toFixed(4)}
              </span>
            </div>

            <div className="space-y-3.5">
              <div>
                <label
                  htmlFor="report-zone"
                  className="mb-1 block text-xs font-bold text-emerald-900"
                >
                  Lugar o referencia en Iquitos *
                </label>
                <input
                  ref={zoneInputRef}
                  id="report-zone"
                  type="text"
                  required
                  value={zoneName}
                  onChange={(e) => setZoneName(e.target.value)}
                  placeholder="Ej. Mercado de Belén esquina Jr. 9 de Diciembre"
                  className="w-full rounded-xl border border-emerald-200 bg-[#fbfaf5] px-3.5 py-2.5 text-sm text-emerald-950 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="report-district"
                    className="mb-1 block text-xs font-bold text-emerald-900"
                  >
                    Distrito
                  </label>
                  <select
                    id="report-district"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full rounded-xl border border-emerald-200 bg-[#fbfaf5] px-3 py-2.5 text-sm text-emerald-950 outline-none focus:border-emerald-500"
                  >
                    <option value="Iquitos">Iquitos</option>
                    <option value="Belén">Belén</option>
                    <option value="Punchana">Punchana</option>
                    <option value="San Juan Bautista">San Juan Bautista</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="report-waste"
                    className="mb-1 block text-xs font-bold text-emerald-900"
                  >
                    Tipo de residuo
                  </label>
                  <select
                    id="report-waste"
                    value={wasteType}
                    onChange={(e) => setWasteType(e.target.value)}
                    className="w-full rounded-xl border border-emerald-200 bg-[#fbfaf5] px-3 py-2.5 text-sm text-emerald-950 outline-none focus:border-emerald-500"
                  >
                    {WASTE_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="report-desc"
                  className="mb-1 block text-xs font-bold text-emerald-900"
                >
                  Detalle breve para la cuadrilla
                </label>
                <textarea
                  id="report-desc"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ej. Hay bolsas acumuladas cerca del desagüe pluvial y botellas PET..."
                  className="w-full rounded-xl border border-emerald-200 bg-[#fbfaf5] px-3.5 py-2 text-sm text-emerald-950 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                />
              </div>

              <div>
                <label
                  htmlFor="report-reporter"
                  className="mb-1 block text-xs font-bold text-emerald-900"
                >
                  Tu nombre o barrio (opcional)
                </label>
                <input
                  id="report-reporter"
                  type="text"
                  value={reporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                  placeholder="Ej. María F. · Barrio Flor de Loreto"
                  className="w-full rounded-xl border border-emerald-200 bg-[#fbfaf5] px-3.5 py-2 text-sm text-emerald-950 outline-none focus:border-emerald-500"
                />
              </div>

              {/* Photo Upload or Simulated Snapshot */}
              <div>
                <span className="mb-1.5 block text-xs font-bold text-emerald-900">
                  Evidencia fotográfica (real o simulada)
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-900 transition hover:bg-emerald-100">
                    <ImagePlus className="h-4 w-4 text-emerald-700" />
                    Subir foto
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setPhotoPreview(
                        createSimulatedPhotoDataUrl(zoneName || 'Iquitos Centro'),
                      )
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900 transition hover:bg-amber-100"
                  >
                    <Camera className="h-4 w-4 text-amber-700" />
                    Usar foto simulada
                  </button>
                  {photoPreview && (
                    <button
                      type="button"
                      onClick={() => setPhotoPreview('')}
                      className="text-xs font-semibold text-red-600 hover:underline"
                    >
                      Quitar
                    </button>
                  )}
                </div>

                {photoPreview && (
                  <img
                    src={photoPreview}
                    alt="Vista previa del reporte"
                    className="mt-2.5 h-28 w-full rounded-2xl border border-emerald-200 object-cover"
                  />
                )}
              </div>

              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-700 to-teal-700 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-900/20 transition hover:from-emerald-600 hover:to-teal-600"
              >
                <Send className="h-4 w-4" />
                Enviar Alerta Ciudadana
                <Sparkles className="h-4 w-4 text-amber-300" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
