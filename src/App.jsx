import { useCallback, useState } from 'react'
import CuadrillaPanel from './components/CuadrillaPanel'
import FallingLeaves from './components/FallingLeaves'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import IquitosMapSection from './components/IquitosMapSection'
import MacawMascot from './components/MacawMascot'
import Navbar from './components/Navbar'
import YouthVolunteerSection from './components/YouthVolunteerSection'
import {
  INITIAL_BRIGADES,
  INITIAL_PET_LOGS,
  INITIAL_REPORTS,
} from './data/iquitosData'

export default function App() {
  const [reports, setReports] = useState(INITIAL_REPORTS)
  const [selectedReportId, setSelectedReportId] = useState(INITIAL_REPORTS[0].id)
  const [cuadrillaMode, setCuadrillaMode] = useState(false)
  const [focusReportFormTick, setFocusReportFormTick] = useState(0)

  const [petBottlesTotal, setPetBottlesTotal] = useState(14850)
  const [petLogs, setPetLogs] = useState(INITIAL_PET_LOGS)
  const [brigades, setBrigades] = useState(INITIAL_BRIGADES)
  const [baseCleanOffset] = useState(140)
  const [baseVolunteersCount, setBaseVolunteersCount] = useState(428)

  const [mascotMessage, setMascotMessage] = useState(
    '¡Hola, paisano! Soy Loretito. Ayúdanos a cuidar Iquitos reportando un punto crítico o registrando tus botellas PET.',
  )
  const [celebrationKey, setCelebrationKey] = useState(0)

  const triggerMascotReaction = useCallback((text) => {
    setMascotMessage(text)
    setCelebrationKey((prev) => prev + 1)
  }, [])

  const cleanPointsCount =
    baseCleanOffset + reports.filter((r) => r.status === 'clean').length
  const criticalCount = reports.filter((r) => r.status === 'critical').length

  const handleAddReport = useCallback(
    (newReport) => {
      setReports((prev) => [newReport, ...prev])
      setSelectedReportId(newReport.id)
      triggerMascotReaction(
        `¡Gracias por avisar sobre ${newReport.zone}! Ya alertamos a la comunidad y a la cuadrilla de Iquitos.`,
      )
    },
    [triggerMascotReaction],
  )

  const handleUpdateReportStatus = useCallback(
    (reportId, nextStatus) => {
      let targetZone = 'el punto'
      setReports((prev) =>
        prev.map((rep) => {
          if (rep.id !== reportId) return rep
          targetZone = rep.zone
          return {
            ...rep,
            status: nextStatus,
            reportedAt:
              nextStatus === 'clean'
                ? 'Limpiado justo ahora'
                : 'Cuadrilla en camino ahora',
            estimatedBags: nextStatus === 'clean' ? 0 : rep.estimatedBags,
          }
        }),
      )

      if (nextStatus === 'clean') {
        triggerMascotReaction(
          `¡Asu mare, qué chamba! ${targetZone} pasó a verde y sumamos un punto limpio para Loreto.`,
        )
      } else {
        triggerMascotReaction(
          `¡Vamos, cuadrilla! ${targetZone} ya figura en proceso de atención.`,
        )
      }
    },
    [triggerMascotReaction],
  )

  const handleLogPetBottles = useCallback(
    (entry) => {
      setPetBottlesTotal((prev) => prev + entry.bottles)
      setPetLogs((prev) => [entry, ...prev])
      triggerMascotReaction(
        `¡Qué orgullo, ${entry.student}! Esas ${entry.bottles} botellas PET ya no contaminarán nuestros ríos.`,
      )
    },
    [triggerMascotReaction],
  )

  const handleToggleBrigade = useCallback(
    (brigadeId) => {
      let joinedNow = false
      let brigadeTitle = ''
      setBrigades((prev) =>
        prev.map((brig) => {
          if (brig.id !== brigadeId) return brig
          joinedNow = !brig.joined
          brigadeTitle = brig.title
          return {
            ...brig,
            joined: joinedNow,
            spotsTaken: joinedNow ? brig.spotsTaken + 1 : brig.spotsTaken - 1,
          }
        }),
      )

      setBaseVolunteersCount((prev) => (joinedNow ? prev + 1 : prev - 1))
      if (joinedNow) {
        triggerMascotReaction(
          `¡Excelente! Te esperamos con toda la energía loretana en "${brigadeTitle}".`,
        )
      }
    },
    [triggerMascotReaction],
  )

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="relative min-h-screen bg-[#fbfaf5] text-emerald-950">
      <FallingLeaves />

      <Navbar
        cuadrillaMode={cuadrillaMode}
        onToggleCuadrilla={setCuadrillaMode}
        criticalCount={criticalCount}
      />

      <main className="relative z-20">
        <HeroSection
          cleanPointsCount={cleanPointsCount}
          petBottlesCount={petBottlesTotal}
          activeVolunteersCount={baseVolunteersCount}
          criticalCount={criticalCount}
          onQuickReport={() => {
            setFocusReportFormTick((t) => t + 1)
            scrollToSection('mapa-iquitos')
          }}
          onGoVolunteer={() => scrollToSection('voluntariado')}
          onEnableCuadrilla={() => {
            setCuadrillaMode(true)
            scrollToSection('cuadrilla-panel')
          }}
        />

        <IquitosMapSection
          reports={reports}
          selectedReportId={selectedReportId}
          onSelectReport={setSelectedReportId}
          onAddReport={handleAddReport}
          focusReportFormTick={focusReportFormTick}
        />

        <CuadrillaPanel
          cuadrillaMode={cuadrillaMode}
          onToggleCuadrilla={setCuadrillaMode}
          reports={reports}
          onUpdateStatus={handleUpdateReportStatus}
          onLocateOnMap={(id) => {
            setSelectedReportId(id)
            scrollToSection('mapa-iquitos')
          }}
        />

        <YouthVolunteerSection
          petLogs={petLogs}
          onLogPetBottles={handleLogPetBottles}
          brigades={brigades}
          onToggleBrigade={handleToggleBrigade}
          onCredentialGenerated={(name) =>
            triggerMascotReaction(
              `¡Felicitaciones, ${name || 'Voluntario'}! Ya tienes tu credencial oficial de RecikLoreto.`,
            )
          }
        />
      </main>

      <Footer />

      <MacawMascot
        message={mascotMessage}
        celebrationKey={celebrationKey}
        onCycleTip={(tip) => triggerMascotReaction(tip)}
      />
    </div>
  )
}
