import { useId, type ReactNode } from 'react'
import styles from './WindowsXP.module.css'

const address = 'http://www.navn.me'
const pageName = 'Navinn Ravindaran'
const title = `${pageName} - Microsoft Internet Explorer`
const assets = import.meta.glob<string>('./assets/*.png', { eager: true, import: 'default' })

function asset(name: string, x: number, y: number, width = 16, height = width) {
  return (
    <image
      href={assets[`./assets/${name}.png`]}
      x={x}
      y={y}
      width={width}
      height={height}
      preserveAspectRatio='none'
    />
  )
}

export function WindowsXP({ children }: { children: ReactNode }) {
  const id = useId()
  return (
    <div className={styles.desktop}>
      <svg
        viewBox='0 0 800 600'
        preserveAspectRatio='none'
        role='img'
        aria-label={`${title}, Windows XP taskbar`}
      >
        <defs>
          <linearGradient id={`${id}-tray`} x2='0' y2='1'>
            <stop stopColor='#0c59b6' />
            <stop offset='.09' stopColor='#19bbf3' />
            <stop offset='.2' stopColor='#0f98ea' />
            <stop offset='.87' stopColor='#0e92ea' />
            <stop offset='1' stopColor='#075bc9' />
          </linearGradient>
          <clipPath id={`${id}-start`}>
            <path d='M0 570H93Q102 585 93 600H0Z' />
          </clipPath>
        </defs>

        {asset('caption', 0, 0, 800, 29)}
        {asset('page', 6, 6)}
        <g className={styles.title}>
          <text x='27' y='21' fill='#003074'>
            {title}
          </text>
          <text x='26' y='20' fill='white'>
            {title}
          </text>
        </g>
        {asset('minimize', 729, 4, 21)}
        {asset('restore', 752, 4, 21)}
        {asset('close', 775, 4, 21)}

        <rect y='29' width='800' height='87' fill='#ece9d8' />
        <path d='M0 29.5H800 M0 51.5H800 M0 89.5H800' stroke='#fff' />
        <path d='M0 50.5H800 M0 88.5H800 M0 115.5H800' stroke='#aca899' />
        {asset('menu', 0, 30, 250, 20)}
        {asset('windows', 761, 29, 39, 22)}

        <g opacity='.5'>
          {asset('back', 3, 54, 32)}
          {asset('forward', 81, 54, 32)}
          {asset('edit', 509, 54, 32)}
        </g>
        {asset('toolbar', 0, 61, 400, 20)}
        <path d='M70 69h7l-3.5 4z M115 69h7l-3.5 4z M456 69h7l-3.5 4z M540 69h7l-3.5 4z' />
        {asset('stop', 128, 54, 32)}
        {asset('refresh', 160, 54, 32)}
        {asset('home', 192, 54, 32)}
        <path d='M228 56v28 M421 56v28 M738 92v21' stroke='#aca899' />
        <path d='M229 56v28 M422 56v28 M739 92v21' stroke='white' />
        {asset('search', 236, 58, 24)}
        {asset('favorites', 306, 54, 32)}
        {asset('history', 386, 54, 32)}
        {asset('mail', 425, 54, 32)}
        {asset('print', 475, 58, 24)}
        {asset('msn', 555, 58, 24)}

        {asset('address', 0, 93, 50, 20)}
        <rect x='58.5' y='92.5' width='628' height='20' fill='white' stroke='#7f9db9' />
        {asset('page', 61, 95)}
        <text x='80' y='107' fontSize='12'>
          {address}
        </text>
        {asset('dropdown', 671, 94, 15, 18)}
        {asset('go', 694, 95)}
        {asset('links-labels', 714, 93, 72, 20)}
        {asset('links', 786, 96, 8, 5)}

        <path d='M0 116.5H800' stroke='#716f64' />
        <rect x='783' y='117' width='17' height='433' fill='#f1f0e9' />
        {asset('scroll', 783, 117, 17)}
        {asset('scroll', 783, 533, 17)}
        <path d='M787 127l4-4 4 4 M787 540l4 4 4-4' stroke='#9faec7' strokeWidth='2' fill='none' />

        <rect y='550' width='800' height='20' fill='#ece9d8' />
        <path
          d='M0 550.5h800 M456 553v15 M487 553v15 M518 553v15 M549 553v15 M580 553v15 M611 553v15'
          stroke='#b5b2a4'
        />
        <path d='M0 551.5h800' stroke='white' />
        {asset('page', 3, 553)}
        {asset('internet', 618, 553)}
        {asset('status', 0, 550, 680, 20)}

        {asset('taskbar', 0, 570, 800, 30)}
        <g clipPath={`url(#${id}-start)`}>{asset('start', 0, 570, 99, 30)}</g>
        {asset('active', 105, 574, 162, 23)}
        {asset('page', 111, 578)}
        <text x='131' y='590' fill='white'>
          {pageName} - Mi...
        </text>
        <rect x='695' y='570' width='105' height='30' fill={`url(#${id}-tray)`} />
        <path d='M694 571v29' stroke='#0c428d' />
        <path d='M696 574v24' stroke='#46bfef' />
        {asset('network', 704, 578)}
        {asset('volume', 723, 578)}
        {asset('clock', 746, 576, 54, 20)}
      </svg>
      <div className={styles.page}>{children}</div>
    </div>
  )
}
