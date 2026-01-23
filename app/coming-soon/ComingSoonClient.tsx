'use client'

import { useEffect, useState } from 'react'

export default function ComingSoonClient() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <>
      {/* Floating particles */}
      <div className="fixed inset-0 -z-5 pointer-events-none overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${6 + i * 0.5}s`,
            }}
          >
            <div
              className="rounded-full opacity-30"
              style={{
                width: `${4 + (i % 3) * 2}px`,
                height: `${4 + (i % 3) * 2}px`,
                background: i % 3 === 0
                  ? '#d946ef'
                  : i % 3 === 1
                    ? '#3b82f6'
                    : '#06b6d4',
              }}
            />
          </div>
        ))}
      </div>
    </>
  )
}
