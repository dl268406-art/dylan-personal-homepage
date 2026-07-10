import { useCallback, useState } from 'react'
import { useLenis } from './hooks/useLenis'
import type { ModuleId } from './data/portfolioV3'
import V3MainMenu from './sections/V3MainMenu'
import SystemPanels from './sections/SystemPanels'

export default function App() {
  useLenis()
  const [activeId, setActiveId] = useState<ModuleId | null>(null)

  const selectModule = useCallback((id: ModuleId, jump = false) => {
    setActiveId(id)
    if (jump) {
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 90)
    }
  }, [])

  return (
    <div className="relative min-h-screen bg-[var(--os-bg)] text-[var(--os-text-main)]">
      <main>
        <V3MainMenu activeId={activeId} onSelect={selectModule} />
        <SystemPanels />
      </main>
    </div>
  )
}
