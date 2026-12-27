import type { ReactNode } from 'react'
import { startClock } from './clock'
import frame from './frame.webp'
import styles from './WindowsXP.module.css'

const address = 'http://www.navn.me/index.html'

export function WindowsXP({ pageName, children }: { pageName: string; children: ReactNode }) {
  const title = `${pageName} - Microsoft Internet Explorer`

  return (
    <div className={styles.desktop}>
      <svg
        className={styles.toolbar}
        data-nosnippet=''
        viewBox='0 67 800 134'
        role='img'
        aria-label={title}
      >
        <image href={frame} width='800' height='201' />
        <g className={styles.title}>
          <text x='27' y='88' fill='#003074'>
            {title}
          </text>
          <text x='26' y='87' fill='white'>
            {title}
          </text>
        </g>
        <text x='80' y='174'>
          {address}
        </text>
      </svg>
      <div className={styles.page}>{children}</div>
      <svg
        className={styles.taskbar}
        data-nosnippet=''
        viewBox='0 0 800 67'
        role='img'
        aria-label='Windows XP taskbar'
      >
        <image href={frame} width='800' height='201' />
        <text x='131' y='57' fill='white'>
          {pageName} - Mi...
        </text>
        <text
          id='clock'
          ref={import.meta.env.DEV ? startClock : undefined}
          x='768'
          y='57'
          textAnchor='middle'
          fill='white'
        >
          10:16 PM
        </text>
      </svg>
    </div>
  )
}
