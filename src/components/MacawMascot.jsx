import { useState } from 'react'
import { MessageCircle, Sparkles, X } from 'lucide-react'
import { LORETO_TIPS } from '../data/iquitosData'

export default function MacawMascot({ message, celebrationKey, onCycleTip }) {
  const [minimized, setMinimized] = useState(false)
  const [showBubble, setShowBubble] = useState(true)

  const handleMascotClick = () => {
    setShowBubble(true)
    if (onCycleTip) {
      const randomTip = LORETO_TIPS[Math.floor(Math.random() * LORETO_TIPS.length)]
      onCycleTip(randomTip)
    }
  }

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => {
          setMinimized(false)
          setShowBubble(true)
        }}
        className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full border border-amber-300 bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-amber-100 shadow-xl transition hover:scale-105 hover:bg-emerald-800"
        aria-label="Abrir a Loretito el Guacamayo"
      >
        <MessageCircle className="h-4 w-4 text-amber-300" />
        <span>Loretito</span>
      </button>
    )
  }

  return (
    <div className="fixed right-3 bottom-3 z-50 flex max-w-[310px] flex-col items-end gap-2 sm:right-5 sm:bottom-5">
      {showBubble && message && (
        <div className="relative rounded-2xl border border-emerald-200 bg-white/95 p-3.5 pr-8 text-xs leading-relaxed text-emerald-950 shadow-xl backdrop-blur-md sm:text-sm">
          <button
            type="button"
            onClick={() => setShowBubble(false)}
            className="absolute top-2 right-2 rounded-full p-1 text-emerald-600 transition hover:bg-emerald-50 hover:text-emerald-900"
            aria-label="Ocultar mensaje del guacamayo"
          >
            <X className="h-3.5 w-3.5" />
          </button>
          <div className="mb-1 flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-amber-600 uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Loretito dice</span>
          </div>
          <p className="font-medium text-emerald-900">{message}</p>
          <div className="absolute -bottom-2 right-7 h-3.5 w-3.5 rotate-45 border-r border-b border-emerald-200 bg-white/95" />
        </div>
      )}

      <div className="flex items-end gap-1.5">
        <button
          type="button"
          onClick={() => setMinimized(true)}
          className="mb-2 rounded-full bg-white/90 px-2 py-1 text-[11px] font-medium text-emerald-700 shadow-sm ring-1 ring-emerald-200 transition hover:bg-emerald-50"
          title="Minimizar mascota"
        >
          Ocultar
        </button>

        <button
          key={celebrationKey}
          type="button"
          onClick={handleMascotClick}
          className={`group relative flex h-20 w-20 cursor-pointer items-center justify-center rounded-full border-2 border-amber-300 bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-700 p-1.5 shadow-2xl transition hover:scale-105 focus:outline-none focus:ring-4 focus:ring-amber-300/60 sm:h-24 sm:w-24 ${
            celebrationKey > 0 ? 'macaw-celebrate' : 'macaw-idle'
          }`}
          title="Haz clic para recibir un consejo amazónico de Loretito"
          aria-label="Mascota Loretito el Guacamayo"
        >
          {/* Modern friendly vector Scarlet & Amazonian Macaw */}
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full drop-shadow-sm"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Jungle leaf halo behind */}
            <circle cx="60" cy="60" r="52" fill="#064e3b" opacity="0.35" />
            {/* Tail feathers */}
            <path d="M52 88L40 112L54 106L60 90Z" fill="#0284c7" />
            <path d="M60 90L62 114L72 106L68 88Z" fill="#dc2626" />
            {/* Scarlet body */}
            <ellipse cx="60" cy="70" rx="24" ry="26" fill="#ef4444" />
            {/* Chest emerald/gold glow */}
            <ellipse cx="56" cy="74" rx="13" ry="17" fill="#dc2626" />
            {/* Wing (Gold + Blue + Emerald) */}
            <path
              d="M66 54C84 55 92 70 84 88C74 88 66 78 64 66Z"
              fill="#f59e0b"
            />
            <path
              d="M70 64C84 66 88 78 82 90C74 88 68 80 68 70Z"
              fill="#0ea5e9"
            />
            <path
              d="M66 56C76 56 83 62 83 69C76 70 69 66 66 56Z"
              fill="#10b981"
            />
            {/* Head */}
            <circle cx="57" cy="41" r="20" fill="#ef4444" />
            {/* Crest feathers */}
            <path d="M48 23C42 15 51 12 56 21Z" fill="#f59e0b" />
            <path d="M55 21C55 12 64 13 62 22Z" fill="#ef4444" />
            {/* White facial patch */}
            <ellipse cx="49" cy="40" rx="10" ry="8" fill="#fffbeb" />
            {/* Happy Eye */}
            <circle cx="48" cy="39" r="3.4" fill="#0f172a" />
            <circle cx="49.2" cy="37.8" r="1.2" fill="#ffffff" />
            {/* Curved Beak */}
            <path
              d="M39 40C30 41 28 49 34 55C37 51 40 48 43 46Z"
              fill="#fde68a"
            />
            <path
              d="M36 47C34 51 37 54 42 52C43 49 41 47 36 47Z"
              fill="#1e293b"
            />
            {/* Feet */}
            <path
              d="M49 94H55M62 94H68"
              stroke="#fbbf24"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}
