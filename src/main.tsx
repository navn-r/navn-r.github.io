import './styles/global.css'
import { App } from './app/App'
import { name, structuredData } from './app/profile'
import { WindowsXP } from './desktop/WindowsXP'
import { CompaqMonitor } from './monitor/CompaqMonitor'

export function Page() {
  return (
    <main>
      <CompaqMonitor>
        <WindowsXP pageName={name}>
          <App />
        </WindowsXP>
      </CompaqMonitor>
      <script type='application/ld+json'>{JSON.stringify(structuredData)}</script>
    </main>
  )
}
