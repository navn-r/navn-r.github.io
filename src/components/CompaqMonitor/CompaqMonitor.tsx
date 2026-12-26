import { useId, type ReactNode } from 'react'
import { MonitorCase } from './MonitorCase'
import { glass, glassStyle, lampStyle, rasterStyle, viewBox } from './geometry'
import styles from './CompaqMonitor.module.css'

export function CompaqMonitor({
  children,
  worn = false,
}: {
  children?: ReactNode
  worn?: boolean
}) {
  const id = useId()
  const powered = children != null
  const paint = (name: string) => `url(#${id}-${name})`

  return (
    <div className={styles.monitor} data-powered={powered}>
      <div className={styles.case} data-nosnippet=''>
        <MonitorCase powered={powered} worn={worn} />
      </div>
      <div className={styles.glass} style={glassStyle}>
        {powered && (
          <div className={styles.raster} style={rasterStyle}>
            <div className={styles.content} style={{ filter: paint('phosphors') }}>
              {children}
            </div>
          </div>
        )}
      </div>
      <svg className={styles.surface} viewBox={viewBox} aria-hidden='true' focusable='false'>
        <defs>
          <filter id={`${id}-phosphors`} colorInterpolationFilters='sRGB'>
            <feColorMatrix
              in='SourceGraphic'
              values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  .63 2.16 .21 0 -2'
              result='highlights'
            />
            <feGaussianBlur in='highlights' stdDeviation='5' result='tight' />
            <feComponentTransfer in='tight' result='halo'>
              <feFuncA type='linear' slope='.13' />
            </feComponentTransfer>
            <feGaussianBlur in='highlights' stdDeviation='32' result='wide' />
            <feComponentTransfer in='wide' result='glow'>
              <feFuncA type='linear' slope='.1' />
            </feComponentTransfer>
            <feOffset in='SourceGraphic' dx='.45' result='shift' />
            <feComposite in='shift' in2='SourceGraphic' operator='atop' />
            <feColorMatrix values='1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0' result='red' />
            <feColorMatrix
              in='SourceGraphic'
              values='0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0'
              result='cyan'
            />
            <feBlend in='red' in2='cyan' mode='screen' result='split' />
            <feComposite in='split' in2='SourceAlpha' operator='in' />
            <feComposite in2='wide' operator='out' />
            <feComponentTransfer result='fringe'>
              <feFuncA type='linear' slope='.29' />
            </feComponentTransfer>
            <feComposite in='fringe' in2='SourceGraphic' operator='atop' result='display' />
            <feBlend in='halo' in2='display' mode='screen' result='emission' />
            <feBlend in='glow' in2='emission' mode='screen' />
            <feGaussianBlur stdDeviation='.25' />
          </filter>
          <radialGradient id={`${id}-edge`} cx='.5' cy='.52' r='.7'>
            <stop offset='.47' stopColor='#0a0d17' stopOpacity='0' />
            <stop offset='.83' stopColor='#090e16' stopOpacity='.19' />
            <stop offset='1' stopColor='#010306' stopOpacity='.8' />
          </radialGradient>
          <filter
            id={`${id}-frost`}
            x='0'
            y='0'
            width='100%'
            height='100%'
            colorInterpolationFilters='sRGB'
          >
            <feTurbulence type='fractalNoise' baseFrequency='.95' stitchTiles='stitch' />
            <feColorMatrix type='saturate' values='0' />
          </filter>
          <pattern id={`${id}-coating`} width='128' height='128' patternUnits='userSpaceOnUse'>
            <rect width='128' height='128' filter={paint('frost')} />
          </pattern>
        </defs>
        {!powered && (
          <g>
            <defs>
              <radialGradient id={`${id}-sheen`} cx='.26' cy='.96' r='.77'>
                <stop stopColor='#aeced0' stopOpacity='.17' />
                <stop offset='.62' stopColor='#8babb6' stopOpacity='.043' />
                <stop offset='1' stopColor='#7894ad' stopOpacity='0' />
              </radialGradient>
              <linearGradient id={`${id}-sides`}>
                <stop stopColor='#010309' stopOpacity='.93' />
                <stop offset='.024' stopColor='#010309' stopOpacity='.57' />
                <stop offset='.066' stopColor='#030912' stopOpacity='0' />
                <stop offset='.91' stopColor='#030912' stopOpacity='0' />
                <stop offset='1' stopColor='#010309' stopOpacity='.78' />
              </linearGradient>
              <linearGradient id={`${id}-shade`} x2='0' y2='1'>
                <stop stopColor='#010105' stopOpacity='.86' />
                <stop offset='.023' stopColor='#06070a' stopOpacity='.31' />
                <stop offset='.16' stopColor='#13151d' stopOpacity='0' />
                <stop offset='.93' stopColor='#13151d' stopOpacity='0' />
                <stop offset='.982' stopColor='#050509' stopOpacity='.12' />
                <stop offset='1' stopColor='#000' stopOpacity='.72' />
              </linearGradient>
            </defs>
            <rect {...glass} fill={paint('sheen')} />
            <rect {...glass} fill={paint('sides')} />
            <rect {...glass} fill={paint('shade')} />
          </g>
        )}
        <rect {...glass} fill={paint('edge')} opacity={powered ? '.11' : 1} />
        <rect {...glass} fill={paint('coating')} opacity={powered ? '.065' : '.081'} />
      </svg>
      {powered && <div aria-hidden='true' className={styles.lampDimmer} style={lampStyle} />}
    </div>
  )
}
