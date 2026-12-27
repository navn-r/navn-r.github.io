import { Fragment, useId, type ReactNode } from 'react'
import contact from './contact.webp?inline'
import sheet from './sheet.webp?inline'
import { observeOverflow } from './overflow'
import { MonitorCase } from './MonitorCase'
import { glass, glassStyle, lampStyle, rasterStyle, viewBox } from './geometry'
import styles from './CompaqMonitor.module.css'

const rasterWidth = 800
const rasterHeight = 600
const colorChannels = [
  ['R', 'G', '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0'],
  ['G', 'B', '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0'],
  ['B', 'R', '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0'],
] as const

function rasterBlur(pixels: number) {
  return `${pixels / rasterWidth} ${pixels / rasterHeight}`
}

function Refraction({ id }: { id: string }) {
  return (
    <filter
      id={`${id}-refraction`}
      primitiveUnits='objectBoundingBox'
      colorInterpolationFilters='sRGB'
      x='0'
      y='0'
      width='100%'
      height='100%'
    >
      <feFlood floodColor='#808080' result='flat' />
      <feImage data-contact='' href={contact} preserveAspectRatio='xMidYMin meet' />
      <feComposite in2='flat' operator='over' result='offset' />
      {colorChannels.map(([x, y, matrix]) => (
        <Fragment key={x}>
          <feDisplacementMap
            in='SourceGraphic'
            in2='offset'
            scale='.012'
            xChannelSelector={x}
            yChannelSelector={y}
          />
          <feColorMatrix values={matrix} result={x} />
        </Fragment>
      ))}
      <feBlend in='R' in2='G' mode='screen' />
      <feBlend in2='B' mode='screen' result='channels' />
      <feBlend in='channels' in2='SourceGraphic' mode='lighten' result='light' />
      <feBlend in='channels' in2='SourceGraphic' mode='darken' result='ink' />
      {/* In contact.webp, blue exceeds red only on the paper side of the rim. */}
      <feColorMatrix
        in='offset'
        values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -12 0 12 0 0'
        result='print'
      />
      <feComposite in='ink' in2='print' operator='in' />
      <feComposite in2='light' operator='over' result='split' />
      <feFlood className={styles.refraction} result='strength' />
      <feComposite in='split' in2='strength' operator='in' />
      <feComposite in2='SourceGraphic' operator='over' />
    </filter>
  )
}

function PaperBend({ id }: { id: string }) {
  return (
    <filter
      id={`${id}-bend`}
      primitiveUnits='objectBoundingBox'
      x='0'
      y='0'
      width='100%'
      height='100%'
      colorInterpolationFilters='sRGB'
    >
      <feImage href={sheet} preserveAspectRatio='xMidYMin slice' result='surface' />
      <feFlood className={styles.flat} floodColor='#808000' />
      <feComposite in2='surface' operator='over' result='offset' />
      {[-0.036, 0, 0.036].map((bias, index) => (
        <Fragment key={bias}>
          <feColorMatrix
            in='offset'
            values={`1 0 ${bias} 0 0  0 1 ${bias} 0 0  0 0 0 0 0  0 0 0 1 0`}
            result='sample'
          />
          <feDisplacementMap
            in='SourceGraphic'
            in2='sample'
            scale='.016'
            xChannelSelector='R'
            yChannelSelector='G'
            result={`paper${index}`}
          />
        </Fragment>
      ))}
      <feComposite in='paper0' in2='paper2' operator='arithmetic' k2='.5' k3='.5' />
      <feComposite in2='paper1' operator='arithmetic' k2='.6' k3='.4' />
    </filter>
  )
}

function Phosphors({ id }: { id: string }) {
  return (
    <filter
      id={`${id}-phosphors`}
      primitiveUnits='objectBoundingBox'
      colorInterpolationFilters='sRGB'
    >
      <feColorMatrix
        in='SourceGraphic'
        values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  .63 2.16 .21 0 -2'
        result='highlights'
      />
      <feGaussianBlur in='SourceGraphic' stdDeviation={rasterBlur(2.75)} result='tight' />
      <feComponentTransfer in='tight' result='halo'>
        <feFuncA type='linear' slope='.55' />
      </feComponentTransfer>
      <feGaussianBlur in='highlights' stdDeviation={rasterBlur(32)} result='wide' />
      <feComponentTransfer in='wide' result='glow'>
        <feFuncA type='linear' slope='.1' />
      </feComponentTransfer>
      <feOffset in='SourceGraphic' dx={0.4 / rasterWidth} result='shift' />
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
        <feFuncA type='linear' slope='.24' />
      </feComponentTransfer>
      <feComposite in='fringe' in2='SourceGraphic' operator='atop' result='display' />
      <feComposite in='display' in2='halo' operator='over' result='emission' />
      <feBlend in='glow' in2='emission' mode='screen' result='lit' />
      <feGaussianBlur stdDeviation={rasterBlur(0.5)} />
      <feComposite in2='lit' operator='arithmetic' k2='.37' k3='.63' result='phosphors' />
      <feFlood className={styles.phosphors} result='strength' />
      <feComposite in='phosphors' in2='strength' operator='in' />
      <feComposite in2='SourceGraphic' operator='over' />
    </filter>
  )
}

export function CompaqMonitor({ children }: { children: ReactNode }) {
  const id = useId()
  const paint = (name: string) => `url(#${id}-${name})`
  const screenStyle = {
    ...rasterStyle,
    '--phosphors': paint('phosphors'),
    '--refraction': paint('refraction'),
    '--paper-bend': paint('bend'),
  }

  return (
    <div
      className={styles.monitor}
      data-monitor=''
      ref={import.meta.env.DEV ? observeOverflow : undefined}
    >
      <div className={styles.case} data-nosnippet=''>
        <MonitorCase />
        <div className={styles.glass} style={glassStyle} />
        <svg className={styles.surface} viewBox={viewBox} aria-hidden='true' focusable='false'>
          <defs>
            <Refraction id={id} />
            <PaperBend id={id} />
            <Phosphors id={id} />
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
            <filter id={`${id}-diffusion`} colorInterpolationFilters='sRGB'>
              <feGaussianBlur stdDeviation='11' />
            </filter>
          </defs>
          <rect
            {...glass}
            className={styles.spill}
            fill='none'
            stroke='#badbff'
            strokeOpacity='.28'
            strokeWidth='12'
            filter={paint('diffusion')}
          />
          <rect {...glass} fill={paint('edge')} opacity='.23' />
          <rect {...glass} fill={paint('coating')} opacity='.065' />
        </svg>
        <div aria-hidden='true' className={styles.lampDimmer} style={lampStyle} />
      </div>
      <div className={styles.raster} style={screenStyle} data-raster=''>
        <div className={styles.shadow} aria-hidden='true' />
        <div className={styles.sheet}>
          <div className={styles.content}>
            <div className={styles.projection}>
              {children}
              <div className={styles.display} aria-hidden='true' data-screen='' />
              <div className={styles.tint} aria-hidden='true' />
            </div>
            <div className={styles.paper} aria-hidden='true' />
          </div>
        </div>
      </div>
    </div>
  )
}
