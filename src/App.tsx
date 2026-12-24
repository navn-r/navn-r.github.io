import { createRoot } from 'react-dom/client'
import { CompaqMonitor } from './components/CompaqMonitor/CompaqMonitor'
import { WindowsXP } from './components/WindowsXP/WindowsXP'
import { Home } from './components/Home/Home'
import './console'

function App() {
  return (
    <main>
      <CompaqMonitor worn>
        <WindowsXP>
          <Home />
        </WindowsXP>
      </CompaqMonitor>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
