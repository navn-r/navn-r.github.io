import './global.css'
import { CompaqMonitor } from './components/CompaqMonitor/CompaqMonitor'
import { WindowsXP } from './components/WindowsXP/WindowsXP'
import { Home } from './components/Home/Home'
import { structuredData } from './profile'

export function App() {
  return (
    <main>
      <CompaqMonitor worn>
        <WindowsXP>
          <Home />
        </WindowsXP>
      </CompaqMonitor>
      <script type='application/ld+json'>{JSON.stringify(structuredData)}</script>
    </main>
  )
}
