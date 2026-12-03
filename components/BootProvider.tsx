'use client'

import { MotionConfig } from 'framer-motion'
import { createContext, useCallback, useContext, useState } from 'react'
import { LoadingScreen } from './LoadingScreen'

const BootContext = createContext(false)

export function useBooted() {
  return useContext(BootContext)
}

export function BootProvider({ children }: { children: React.ReactNode }) {
  const [booted, setBooted] = useState(false)
  const handleComplete = useCallback(() => setBooted(true), [])

  return (
    <MotionConfig reducedMotion="user">
      <BootContext.Provider value={booted}>
        <LoadingScreen onComplete={handleComplete} />
        {children}
      </BootContext.Provider>
    </MotionConfig>
  )
}
