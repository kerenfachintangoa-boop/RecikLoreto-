const LEAF_ITEMS = [
  { id: 1, left: '6%', size: 22, duration: 15, delay: 0, color: '#10b981' },
  { id: 2, left: '16%', size: 18, duration: 19, delay: -4, color: '#059669' },
  { id: 3, left: '29%', size: 24, duration: 17, delay: -9, color: '#34d399' },
  { id: 4, left: '44%', size: 17, duration: 21, delay: -2, color: '#10b981' },
  { id: 5, left: '61%', size: 21, duration: 16, delay: -7, color: '#047857' },
  { id: 6, left: '74%', size: 19, duration: 20, delay: -11, color: '#34d399' },
  { id: 7, left: '86%', size: 23, duration: 18, delay: -5, color: '#059669' },
  { id: 8, left: '94%', size: 16, duration: 22, delay: -14, color: '#10b981' },
]

export default function FallingLeaves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {LEAF_ITEMS.map((leaf) => (
        <svg
          key={leaf.id}
          viewBox="0 0 32 32"
          fill="none"
          className="leaf-particle absolute -top-10"
          style={{
            left: leaf.left,
            width: `${leaf.size}px`,
            height: `${leaf.size}px`,
            animationDuration: `${leaf.duration}s`,
            animationDelay: `${leaf.delay}s`,
          }}
        >
          <path
            d="M5 26C5 14 14 5 27 5C27 18 18 27 7 27C5.8 27 5 26.5 5 26Z"
            fill={leaf.color}
          />
          <path
            d="M8 24C13 18 19 13 25 7"
            stroke="#ecfdf5"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      ))}
    </div>
  )
}
