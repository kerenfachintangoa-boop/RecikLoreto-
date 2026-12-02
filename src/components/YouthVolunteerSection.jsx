import { useState } from 'react'
import {
  Award,
  CalendarDays,
  CheckCircle2,
  Download,
  Droplets,
  GraduationCap,
  MapPin,
  Printer,
  Recycle,
  Sparkles,
  Upload,
  Users,
} from 'lucide-react'
import { CREDENTIAL_AVATARS, INSTITUTIONS } from '../data/iquitosData'

function downloadCredentialPng({
  name,
  institution,
  district,
  avatar,
  photoUrl,
  bottlesTotal,
  cardId,
}) {
  const canvas = document.createElement('canvas')
  canvas.width = 960
  canvas.height = 580
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const drawCardBase = (loadedImg = null) => {
    // Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 960, 580)
    bgGrad.addColorStop(0, '#022c22')
    bgGrad.addColorStop(0.55, '#065f46')
    bgGrad.addColorStop(1, '#0f766e')
    ctx.fillStyle = bgGrad
    ctx.fillRect(0, 0, 960, 580)

    // Decorative circles
    ctx.fillStyle = 'rgba(251, 191, 36, 0.14)'
    ctx.beginPath()
    ctx.arc(860, 90, 160, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = 'rgba(34, 211, 238, 0.12)'
    ctx.beginPath()
    ctx.arc(110, 510, 180, 0, Math.PI * 2)
    ctx.fill()

    // Gold border frame
    ctx.strokeStyle = '#fcd34d'
    ctx.lineWidth = 6
    ctx.strokeRect(22, 22, 916, 536)

    // Top banner pill
    ctx.fillStyle = '#fbbf24'
    ctx.fillRect(54, 52, 430, 40)
    ctx.fillStyle = '#022c22'
    ctx.font = 'bold 18px sans-serif'
    ctx.fillText('VOLUNTARIO AMAZÓNICO OFICIAL', 72, 78)

    // Title
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 42px sans-serif'
    ctx.fillText('RecikLoreto', 54, 146)
    ctx.fillStyle = '#a7f3d0'
    ctx.font = '600 20px sans-serif'
    ctx.fillText('Iquitos · Guardianes del Nanay, Itaya y Amazonas', 54, 180)

    // Avatar / photo frame
    ctx.save()
    ctx.beginPath()
    ctx.arc(154, 326, 86, 0, Math.PI * 2)
    ctx.closePath()
    ctx.clip()

    if (loadedImg) {
      ctx.drawImage(loadedImg, 68, 240, 172, 172)
    } else {
      ctx.fillStyle = avatar.bg
      ctx.fillRect(68, 240, 172, 172)
      ctx.font = '82px sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(avatar.emoji, 154, 332)
      ctx.textAlign = 'left'
      ctx.textBaseline = 'alphabetic'
    }
    ctx.restore()

    ctx.strokeStyle = '#fcd34d'
    ctx.lineWidth = 5
    ctx.beginPath()
    ctx.arc(154, 326, 86, 0, Math.PI * 2)
    ctx.stroke()

    // Volunteer details
    ctx.fillStyle = '#fde68a'
    ctx.font = 'bold 16px sans-serif'
    ctx.fillText('NOMBRE DEL VOLUNTARIO', 280, 260)
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 34px sans-serif'
    ctx.fillText((name || 'Joven Loretano').slice(0, 28), 280, 302)

    ctx.fillStyle = '#fde68a'
    ctx.font = 'bold 16px sans-serif'
    ctx.fillText('CENTRO DE ESTUDIOS / ORGANIZACIÓN', 280, 348)
    ctx.fillStyle = '#ecfdf5'
    ctx.font = '600 22px sans-serif'
    ctx.fillText((institution || 'UNAP — Loreto').slice(0, 42), 280, 382)

    ctx.fillStyle = '#fde68a'
    ctx.font = 'bold 16px sans-serif'
    ctx.fillText('ZONA DE ACCIÓN', 280, 428)
    ctx.fillStyle = '#ecfdf5'
    ctx.font = '600 21px sans-serif'
    ctx.fillText(`${district || 'Iquitos'}, Loreto · Perú`, 280, 460)

    // Bottom impact badge
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)'
    ctx.fillRect(54, 488, 852, 46)
    ctx.fillStyle = '#fcd34d'
    ctx.font = 'bold 19px sans-serif'
    ctx.fillText(
      `♻️ ${bottlesTotal.toLocaleString('es-PE')} botellas PET registradas   ·   ID: ${cardId}`,
      74,
      518,
    )

    const link = document.createElement('a')
    link.download = `credencial-recikloreto-${(name || 'voluntario')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  if (photoUrl) {
    const img = new Image()
    img.onload = () => drawCardBase(img)
    img.onerror = () => drawCardBase(null)
    img.src = photoUrl
  } else {
    drawCardBase(null)
  }
}

export default function YouthVolunteerSection({
  petLogs,
  onLogPetBottles,
  brigades,
  onToggleBrigade,
  onCredentialGenerated,
}) {
  // PET Calculator state
  const [studentName, setStudentName] = useState('')
  const [institution, setInstitution] = useState(INSTITUTIONS[0])
  const [petZone, setPetZone] = useState('Malecón Tarapacá / Belén')
  const [bottleCount, setBottleCount] = useState(40)
  const [petToast, setPetToast] = useState('')

  // Digital Credential state
  const [credName, setCredName] = useState('Mateo Vásquez Ríos')
  const [credInstitution, setCredInstitution] = useState(INSTITUTIONS[0])
  const [credDistrict, setCredDistrict] = useState('Iquitos')
  const [selectedAvatarId, setSelectedAvatarId] = useState(CREDENTIAL_AVATARS[0].id)
  const [credPhotoUrl, setCredPhotoUrl] = useState('')
  const [personalBottles, setPersonalBottles] = useState(120)

  const selectedAvatar =
    CREDENTIAL_AVATARS.find((a) => a.id === selectedAvatarId) || CREDENTIAL_AVATARS[0]
  const kgSaved = (Math.max(0, Number(bottleCount) || 0) / 35).toFixed(2)
  const litersProtected = (Math.max(0, Number(bottleCount) || 0) * 12).toLocaleString(
    'es-PE',
  )
  const cardId = `RL-2026-${String(1040 + personalBottles).slice(-4)}`

  const handlePetSubmit = (event) => {
    event.preventDefault()
    const amount = Math.max(1, Number(bottleCount) || 0)
    const finalName = studentName.trim() || 'Joven Voluntario'

    onLogPetBottles({
      id: `pet-${Date.now()}`,
      student: finalName,
      institution,
      zone: petZone.trim() || 'Iquitos',
      bottles: amount,
      time: 'Justo ahora',
    })

    setPersonalBottles((prev) => prev + amount)
    if (!studentName.trim()) {
      setPetToast(`¡+${amount} botellas PET sumadas por tu zona!`)
    } else {
      setCredName(finalName)
      setCredInstitution(institution)
      setPetToast(`¡Bravo, ${finalName}! +${amount} botellas PET registradas.`)
    }
    setBottleCount(35)
    setTimeout(() => setPetToast(''), 5000)
  }

  const handleAvatarUpload = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCredPhotoUrl(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  return (
    <section id="voluntariado" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-xs font-bold tracking-wide text-teal-900 uppercase">
          <GraduationCap className="h-3.5 w-3.5" />
          Juventud Loretana en Acción
        </span>
        <h2 className="font-display mt-2 text-2xl font-extrabold text-emerald-950 sm:text-4xl">
          Zona de Voluntariado Juvenil y Reciclaje PET
        </h2>
        <p className="mt-2 text-sm text-emerald-800/85 sm:text-base">
          Para estudiantes de colegios, institutos y universidades de Loreto. Registra tus
          botellas PET, únete a las brigadas en nuestros ríos y genera tu credencial
          oficial al instante.
        </p>
      </div>

      {/* Top Row: PET Calculator + Brigade Calendar */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* PET Calculator & Logger */}
        <div className="rounded-3xl border border-emerald-200 bg-white p-5 shadow-xl shadow-emerald-950/5 sm:p-6 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between border-b border-emerald-100 pb-3.5">
            <div>
              <h3 className="font-display text-lg font-extrabold text-emerald-950">
                Calculadora y Registro PET
              </h3>
              <p className="text-xs text-emerald-700">
                Convierte tus botellas recolectadas en impacto real para Loreto.
              </p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <Recycle className="h-5 w-5" />
            </span>
          </div>

          {petToast && (
            <div className="mb-4 flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>{petToast}</span>
            </div>
          )}

          <form onSubmit={handlePetSubmit} className="space-y-3.5">
            <div>
              <label
                htmlFor="pet-student"
                className="mb-1 block text-xs font-bold text-emerald-900"
              >
                Tu nombre o equipo
              </label>
              <input
                id="pet-student"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Ej. Lucía Mendoza / 5to B CNI"
                className="w-full rounded-xl border border-emerald-200 bg-[#fbfaf5] px-3.5 py-2.5 text-sm text-emerald-950 outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label
                htmlFor="pet-inst"
                className="mb-1 block text-xs font-bold text-emerald-900"
              >
                Colegio, instituto o universidad
              </label>
              <select
                id="pet-inst"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                className="w-full rounded-xl border border-emerald-200 bg-[#fbfaf5] px-3 py-2.5 text-sm text-emerald-950 outline-none focus:border-emerald-500"
              >
                {INSTITUTIONS.map((inst) => (
                  <option key={inst} value={inst}>
                    {inst}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="pet-zone"
                className="mb-1 block text-xs font-bold text-emerald-900"
              >
                Zona de recolección
              </label>
              <input
                id="pet-zone"
                type="text"
                value={petZone}
                onChange={(e) => setPetZone(e.target.value)}
                placeholder="Ej. Puerto de Nanay, Punchana"
                className="w-full rounded-xl border border-emerald-200 bg-[#fbfaf5] px-3.5 py-2.5 text-sm text-emerald-950 outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label
                  htmlFor="pet-count"
                  className="text-xs font-bold text-emerald-900"
                >
                  Cantidad de botellas PET
                </label>
                <div className="flex gap-1">
                  {[15, 35, 70, 120].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setBottleCount(preset)}
                      className="cursor-pointer rounded-lg bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-900 hover:bg-emerald-200"
                    >
                      +{preset}
                    </button>
                  ))}
                </div>
              </div>
              <input
                id="pet-count"
                type="number"
                min={1}
                max={10000}
                value={bottleCount}
                onChange={(e) => setBottleCount(e.target.value)}
                className="w-full rounded-xl border border-emerald-200 bg-[#fbfaf5] px-3.5 py-2.5 text-base font-extrabold text-emerald-950 outline-none focus:border-emerald-500"
              />
            </div>

            {/* Live Impact Preview */}
            <div className="grid grid-cols-2 gap-2.5 rounded-2xl bg-gradient-to-br from-emerald-50 to-cyan-50 p-3.5 ring-1 ring-emerald-200">
              <div>
                <p className="text-[11px] font-semibold text-emerald-700">
                  Plástico desviado
                </p>
                <p className="font-display text-lg font-extrabold text-emerald-950">
                  {kgSaved} kg
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-cyan-800">
                  Agua amazónica protegida
                </p>
                <p className="font-display text-lg font-extrabold text-cyan-950">
                  {litersProtected} L
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 px-5 py-3.5 text-sm font-extrabold text-emerald-950 shadow-md transition hover:from-amber-300 hover:to-orange-300"
            >
              <Recycle className="h-4 w-4" />
              Registrar Botellas Rescatadas
            </button>
          </form>

          {/* Recent PET contributions */}
          <div className="mt-5 border-t border-emerald-100 pt-4">
            <p className="mb-2.5 text-xs font-extrabold tracking-wide text-emerald-800 uppercase">
              Últimos aportes juveniles
            </p>
            <ul className="space-y-2">
              {petLogs.slice(0, 4).map((log) => (
                <li
                  key={log.id}
                  className="flex items-center justify-between rounded-xl bg-[#fbfaf5] px-3 py-2 text-xs ring-1 ring-emerald-100"
                >
                  <div className="min-w-0 pr-2">
                    <p className="truncate font-bold text-emerald-950">{log.student}</p>
                    <p className="truncate text-[11px] text-emerald-700">
                      {log.zone} · {log.time}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-1 font-extrabold text-emerald-900">
                    +{log.bottles} PET
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Brigades Calendar */}
        <div className="rounded-3xl border border-emerald-200 bg-white p-5 shadow-xl shadow-emerald-950/5 sm:p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between border-b border-emerald-100 pb-3.5">
            <div>
              <h3 className="font-display text-lg font-extrabold text-emerald-950">
                Calendario de Brigadas en Ríos y Barrios
              </h3>
              <p className="text-xs text-emerald-700">
                Súmate con tu promoción, facultad o vecinos para limpiar nuestras cuencas.
              </p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-800">
              <CalendarDays className="h-5 w-5" />
            </span>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {brigades.map((brig) => {
              const fillPct = Math.min(
                100,
                Math.round((brig.spotsTaken / brig.spotsTotal) * 100),
              )
              return (
                <article
                  key={brig.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                    brig.joined
                      ? 'border-emerald-400 bg-emerald-50/70 shadow-sm'
                      : 'border-emerald-200/90 bg-[#fbfaf5] hover:border-emerald-300'
                  }`}
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-emerald-900 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                        {brig.date}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-800">
                        <Droplets className="h-3 w-3" />
                        {brig.river}
                      </span>
                    </div>

                    <h4 className="font-display text-base font-extrabold text-emerald-950">
                      {brig.title}
                    </h4>

                    <p className="mt-1 text-xs font-medium text-emerald-800">
                      {brig.time}
                    </p>
                    <p className="mt-1 flex items-start gap-1 text-xs text-slate-600">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{brig.location}</span>
                    </p>
                    <p className="mt-1 text-[11px] font-semibold text-teal-800">
                      Convoca: {brig.organizer}
                    </p>
                  </div>

                  <div className="mt-4">
                    <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold text-emerald-900">
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {brig.spotsTaken} / {brig.spotsTotal} inscritos
                      </span>
                      <span>{fillPct}%</span>
                    </div>
                    <div className="mb-3 h-2 w-full overflow-hidden rounded-full bg-emerald-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all"
                        style={{ width: `${fillPct}%` }}
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleBrigade(brig.id)}
                      className={`flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-extrabold transition ${
                        brig.joined
                          ? 'border border-emerald-400 bg-white text-emerald-900 hover:bg-red-50 hover:text-red-700'
                          : 'bg-emerald-700 text-white hover:bg-emerald-600'
                      }`}
                    >
                      {brig.joined ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          ¡Inscrito en brigada! (Salir)
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                          Unirme a la brigada
                        </>
                      )}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>

      {/* Digital Credential Generator */}
      <div className="mt-8 rounded-3xl border border-emerald-200 bg-gradient-to-br from-white via-[#fbfaf5] to-emerald-50/70 p-5 shadow-xl shadow-emerald-950/5 sm:p-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
              <Award className="h-3.5 w-3.5" />
              Identidad Oficial RecikLoreto
            </span>
            <h3 className="font-display mt-2 text-2xl font-extrabold text-emerald-950">
              Generador de Credencial Digital
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-emerald-800/85 sm:text-sm">
              Personaliza tu carnet de Voluntario Amazónico Oficial, descárgalo en PNG o
              imprímelo para tus jornadas en colegios, institutos y universidades.
            </p>

            <div className="mt-5 space-y-3.5">
              <div>
                <label
                  htmlFor="cred-name"
                  className="mb-1 block text-xs font-bold text-emerald-900"
                >
                  Nombre completo
                </label>
                <input
                  id="cred-name"
                  type="text"
                  value={credName}
                  onChange={(e) => setCredName(e.target.value)}
                  placeholder="Tu nombre y apellidos"
                  className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm text-emerald-950 outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cred-inst"
                    className="mb-1 block text-xs font-bold text-emerald-900"
                  >
                    Centro de estudios
                  </label>
                  <input
                    id="cred-inst"
                    list="loreto-institutions"
                    value={credInstitution}
                    onChange={(e) => setCredInstitution(e.target.value)}
                    className="w-full rounded-xl border border-emerald-200 bg-white px-3 py-2.5 text-sm text-emerald-950 outline-none focus:border-emerald-500"
                  />
                  <datalist id="loreto-institutions">
                    {INSTITUTIONS.map((inst) => (
                      <option key={inst} value={inst} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label
                    htmlFor="cred-district"
                    className="mb-1 block text-xs font-bold text-emerald-900"
                  >
                    Distrito / Zona
                  </label>
                  <select
                    id="cred-district"
                    value={credDistrict}
                    onChange={(e) => setCredDistrict(e.target.value)}
                    className="w-full rounded-xl border border-emerald-200 bg-white px-3 py-2.5 text-sm text-emerald-950 outline-none focus:border-emerald-500"
                  >
                    <option value="Iquitos">Iquitos</option>
                    <option value="Belén">Belén</option>
                    <option value="Punchana">Punchana</option>
                    <option value="San Juan Bautista">San Juan Bautista</option>
                    <option value="Nauta">Nauta</option>
                  </select>
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-bold text-emerald-900">
                  Elige tu guardián amazónico o sube tu foto
                </span>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {CREDENTIAL_AVATARS.map((av) => (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => {
                        setSelectedAvatarId(av.id)
                        setCredPhotoUrl('')
                      }}
                      className={`flex cursor-pointer flex-col items-center rounded-xl border p-2 text-center transition ${
                        !credPhotoUrl && selectedAvatarId === av.id
                          ? 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-300'
                          : 'border-emerald-200 bg-white hover:bg-emerald-50/50'
                      }`}
                    >
                      <span className="text-xl leading-none">{av.emoji}</span>
                      <span className="mt-1 truncate text-[10px] font-bold text-emerald-900">
                        {av.label}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3 py-2 text-xs font-bold text-emerald-900 hover:bg-emerald-50">
                    <Upload className="h-3.5 w-3.5 text-emerald-700" />
                    Subir foto propia
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                  </label>
                  {credPhotoUrl && (
                    <button
                      type="button"
                      onClick={() => setCredPhotoUrl('')}
                      className="cursor-pointer text-xs font-bold text-red-600 hover:underline"
                    >
                      Volver a avatar
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Live Printable / Downloadable Card Preview */}
          <div className="flex flex-col items-center lg:col-span-7">
            <div
              id="printable-credential"
              className="relative w-full max-w-[500px] overflow-hidden rounded-3xl border-4 border-amber-300 bg-gradient-to-br from-emerald-950 via-emerald-800 to-teal-800 p-6 text-white shadow-2xl"
            >
              {/* Subtle Amazonia texture circles */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-amber-400/20 blur-xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-12 h-44 w-44 rounded-full bg-cyan-400/15 blur-xl"
              />

              <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-emerald-400/30 pb-3.5">
                <div>
                  <span className="inline-block rounded-md bg-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-emerald-950 uppercase">
                    Voluntario Amazónico Oficial - RecikLoreto
                  </span>
                  <p className="font-display mt-1.5 text-lg font-extrabold tracking-tight text-white">
                    Credencial Comunitaria de Loreto
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-amber-200">
                  {cardId}
                </span>
              </div>

              <div className="relative mt-5 flex flex-col items-center gap-5 sm:flex-row">
                <div
                  className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-amber-300 shadow-lg"
                  style={{
                    backgroundColor: credPhotoUrl ? '#064e3b' : selectedAvatar.bg,
                  }}
                >
                  {credPhotoUrl ? (
                    <img
                      src={credPhotoUrl}
                      alt={credName || 'Voluntario'}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-5xl" role="img" aria-label={selectedAvatar.label}>
                      {selectedAvatar.emoji}
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1 text-center sm:text-left">
                  <p className="text-[10px] font-bold tracking-wider text-amber-300 uppercase">
                    Nombre del voluntario
                  </p>
                  <p className="font-display truncate text-xl font-extrabold text-white sm:text-2xl">
                    {credName.trim() || 'Tu Nombre Aquí'}
                  </p>

                  <p className="mt-2 text-[10px] font-bold tracking-wider text-amber-300 uppercase">
                    Centro de estudios
                  </p>
                  <p className="truncate text-sm font-semibold text-emerald-100">
                    {credInstitution.trim() || 'Institución Educativa de Loreto'}
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-100">
                      📍 {credDistrict}, Loreto
                    </span>
                    <span className="rounded-full bg-amber-400/25 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
                      ♻️ {personalBottles} PET rescatadas
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative mt-5 flex items-center justify-between rounded-2xl bg-emerald-950/55 px-4 py-2.5 text-[11px] text-emerald-200">
                <span>Guardianes de los ríos Nanay, Itaya y Amazonas</span>
                <span className="font-bold text-amber-300">SELVA VIVA ✓</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  downloadCredentialPng({
                    name: credName,
                    institution: credInstitution,
                    district: credDistrict,
                    avatar: selectedAvatar,
                    photoUrl: credPhotoUrl,
                    bottlesTotal: personalBottles,
                    cardId,
                  })
                  onCredentialGenerated(credName)
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-emerald-800 px-5 py-3 text-xs font-extrabold text-white shadow-md transition hover:bg-emerald-700"
              >
                <Download className="h-4 w-4 text-amber-300" />
                Descargar Credencial (PNG)
              </button>

              <button
                type="button"
                onClick={() => {
                  onCredentialGenerated(credName)
                  window.print()
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-emerald-300 bg-white px-5 py-3 text-xs font-extrabold text-emerald-950 shadow-sm transition hover:bg-emerald-50"
              >
                <Printer className="h-4 w-4 text-emerald-700" />
                Imprimir Credencial
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
