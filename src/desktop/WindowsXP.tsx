import type { ReactNode } from 'react'
import { startClock } from './clock'
import frame from './frame.png'
import styles from './WindowsXP.module.css'

const address = 'http://www.navn.me/index.html'
const bottomHeight = 67
const topHeight = 134
const frameHeight = bottomHeight + topHeight

export function WindowsXP({ pageName, children }: { pageName: string; children: ReactNode }) {
  const title = `${pageName} - Microsoft Internet Explorer`

  return (
    <div className={styles.desktop}>
      <div className={styles.frame} data-nosnippet=''>
        <svg
          viewBox='0 0 800 600'
          preserveAspectRatio='none'
          role='img'
          aria-label={`${title}, Windows XP taskbar`}
        >
          <rect x='783' y='117' width='17' height='433' fill='#f1f0e9' />
          <image href={frame} y={-bottomHeight} width='800' height={frameHeight} />
          <image href={frame} y={600 - bottomHeight} width='800' height={frameHeight} />
          <g className={styles.title}>
            <text x='27' y='21' fill='#003074'>
              {title}
            </text>
            <text x='26' y='20' fill='white'>
              {title}
            </text>
          </g>
          <text x='80' y='107'>
            {address}
          </text>
          <text x='131' y='590' fill='white'>
            {pageName} - Mi...
          </text>
          <text
            id='clock'
            ref={import.meta.env.DEV ? startClock : undefined}
            x='768'
            y='590'
            textAnchor='middle'
            fill='white'
          >
            10:16 PM
          </text>
        </svg>
      </div>
      <div className={styles.page}>{children}</div>
    </div>
  )
}
