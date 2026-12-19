import { useEffect, useRef, useState, type ReactNode } from 'react'
import './App.css'
import { PATTERNS } from './patterns/library'
import { META } from './patterns/meta'
import type { Measurements } from './patterns/types'
import type { Units } from './lib/units'
import type { Look } from './lib/colors'
import type { SizeChoice } from './lib/sizes'
import { useStoredState } from './lib/useStoredState'
import { useAutoUpdate } from './lib/useAutoUpdate'
import { HomeScreen } from './screens/HomeScreen'
import { PatternScreen } from './screens/PatternScreen'
import { SavedScreen } from './screens/SavedScreen'
import { MeScreen } from './screens/MeScreen'
import { IconGrid, IconHeart, IconUser } from './components/Icons'

type Tab = 'patterns' | 'saved' | 'me'

const idFromHash = () => {
  const m = window.location.hash.match(/^#pattern\/(.+)$/)
  return m && PATTERNS.some((p) => p.id === m[1]) ? m[1] : null
}

const TABS: { id: Tab; label: string; icon: ReactNode }[] = [
  { id: 'patterns', label: 'Patterns', icon: <IconGrid /> },
  { id: 'saved', label: 'Saved', icon: <IconHeart /> },
  { id: 'me', label: 'Me', icon: <IconUser /> },
]

function App() {
  const [tab, setTab] = useState<Tab>('patterns')
  // The open pattern lives in the address (#pattern/<id>) so the phone's back gesture closes it.
  const [openId, setOpenIdState] = useState<string | null>(idFromHash)
  const pushed = useRef(false)
  useEffect(() => {
    const sync = () => setOpenIdState(idFromHash())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  const setOpenId = (id: string | null) => {
    if (id) {
      pushed.current = true
      window.location.hash = `pattern/${id}`
    } else if (pushed.current) {
      pushed.current = false
      history.back()
    } else {
      history.replaceState(null, '', window.location.pathname)
      setOpenIdState(null)
    }
  }
  const [units, setUnits] = useStoredState<Units>('units', 'cm')
  const [measurements, setMeasurements] = useStoredState<Measurements>('measurements', {})
  const [saved, setSaved] = useStoredState<string[]>('saved', [])
  const [size, setSize] = useStoredState<SizeChoice>('size', 'M')
  const [fabricWidth, setFabricWidth] = useStoredState<number>('fabricWidth', 150)
  const [have, setHave] = useStoredState<number | null>('fabricHave', null)
  const [looks, setLooks] = useStoredState<Record<string, Look>>('looks', {})
  const [progress, setProgress] = useStoredState<Record<string, number[]>>('progress', {})

  useAutoUpdate(openId === null)

  const lookFor = (id: string) => looks[id] ?? META[id].look
  const shared = { units, measurements, size, setSize, fabricWidth, setFabricWidth }
  const open = PATTERNS.find((p) => p.id === openId)

  let content: ReactNode
  if (open) {
    content = (
      <PatternScreen
        pattern={open}
        {...shared}
        look={lookFor(open.id)}
        setLook={(l) => setLooks((all) => ({ ...all, [open.id]: l }))}
        done={progress[open.id] ?? []}
        setDone={(d) => setProgress((all) => ({ ...all, [open.id]: d }))}
        saved={saved.includes(open.id)}
        onToggleSave={() => setSaved((s) => (s.includes(open.id) ? s.filter((id) => id !== open.id) : [...s, open.id]))}
        onBack={() => setOpenId(null)}
      />
    )
  } else if (tab === 'patterns') {
    content = <HomeScreen onOpen={setOpenId} lookFor={lookFor} {...shared} have={have} setHave={setHave} />
  } else if (tab === 'saved') {
    content = <SavedScreen saved={saved} lookFor={lookFor} onOpen={setOpenId} />
  } else {
    content = <MeScreen units={units} setUnits={setUnits} measurements={measurements} setMeasurements={setMeasurements} />
  }

  return (
    <div className="app">
      <main className={open ? 'app-content no-nav' : 'app-content'} key={openId ?? tab}>
        {content}
      </main>

      {!open && (
        <nav className="tab-bar">
          {TABS.map((t) => (
            <button key={t.id} type="button" className={t.id === tab ? 'tab active' : 'tab'} onClick={() => setTab(t.id)}>
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  )
}

export default App
