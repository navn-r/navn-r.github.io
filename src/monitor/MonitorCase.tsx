import { useId } from 'react'
import caseWear from './case-wear.webp'
import { filterBounds, glass, lamp, viewBox } from './geometry'

const upperRim = 'M 0 1035 L 9 40 Q 10 9 49 8 Q 615 -5 1181 8 Q 1220 9 1221 40 L 1230 1035'
const lowerRim = 'Q 1230 1060 1199 1063 Q 615 1100 31 1063 Q 0 1060 0 1035'
const housing = `${upperRim} ${lowerRim} Z`
const panel = 'M 85 1056 V 932 Q 615 928 1145 932 V 1056'
const powerSymbol = 'M 924 985 A 9 9 0 1 0 936 985 M 930 981 V 990'
const foot =
  'M 280 1175 C 280 1146 404 1111 615 1111 S 950 1146 950 1175 C 950 1225 280 1225 280 1175 Z'
const pivot = 'M 350 1072 Q 417 1120 435 1124 C 491 1144 739 1144 795 1124 Q 813 1120 880 1072 Z'
const socket = 'M 425 1103 H 805 V 1127 C 805 1153 425 1153 425 1127 Z'
const keys = [
  'M 542 981 H 484 A 10 10 0 0 0 484 1001 H 542 Z',
  'M 546 981 H 613 V 1001 H 546 Z',
  'M 617 981 H 684 V 1001 H 617 Z',
  'M 688 981 H 746 A 10 10 0 0 1 746 1001 H 688 Z',
]

export function MonitorCase() {
  const id = useId()
  const paint = (name: string) => `url(#${id}-${name})`

  return (
    <svg viewBox={viewBox} aria-hidden='true' focusable='false'>
      <defs colorInterpolationFilters='sRGB'>
        <linearGradient id={`${id}-silver`}>
          <stop stopColor='#485158' />
          <stop offset='.009' stopColor='#8b949c' />
          <stop offset='.018' stopColor='#d7e3e7' />
          <stop offset='.029' stopColor='#f9ffff' />
          <stop offset='.041' stopColor='#dfe8ec' />
          <stop offset='.052' stopColor='#bcc6ca' />
          <stop offset='.078' stopColor='#adb7bc' />
          <stop offset='.16' stopColor='#c4ccd0' />
          <stop offset='.38' stopColor='#b3bdc4' />
          <stop offset='.68' stopColor='#a3abb3' />
          <stop offset='.89' stopColor='#8b909a' />
          <stop offset='.936' stopColor='#949aa2' />
          <stop offset='.955' stopColor='#868e96' />
          <stop offset='.974' stopColor='#626975' />
          <stop offset='.989' stopColor='#373943' />
          <stop offset='1' stopColor='#22262c' />
        </linearGradient>
        <linearGradient id={`${id}-rim`}>
          <stop stopColor='#8d9ba3' />
          <stop offset='.04' stopColor='#f4fbff' />
          <stop offset='.31' stopColor='#cddae2' />
          <stop offset='.71' stopColor='#949ca6' />
          <stop offset='.96' stopColor='#707785' />
          <stop offset='1' stopColor='#68717e' />
        </linearGradient>
        <linearGradient id={`${id}-recess`} x2='0' y2='1'>
          <stop stopColor='#40444c' />
          <stop offset='.017' stopColor='#777e86' />
          <stop offset='.08' stopColor='#8d9398' />
          <stop offset='.82' stopColor='#aaafb5' />
          <stop offset='.978' stopColor='#dde3e6' />
          <stop offset='.995' stopColor='#f5fcff' />
          <stop offset='1' stopColor='#c2c9ce' />
        </linearGradient>
        <linearGradient id={`${id}-engraving`} y2='1'>
          <stop stopColor='#eef2f3' />
          <stop offset='.5' stopColor='#a5a9ae' />
          <stop offset='1' stopColor='#5e6269' />
        </linearGradient>
        <linearGradient id={`${id}-base`}>
          <stop stopColor='#17191c' />
          <stop offset='.034' stopColor='#5c6268' />
          <stop offset='.084' stopColor='#2f3439' />
          <stop offset='.18' stopColor='#181a1e' />
          <stop offset='.52' stopColor='#111317' />
          <stop offset='.83' stopColor='#08090c' />
          <stop offset='.96' stopColor='#21242b' />
          <stop offset='1' stopColor='#414650' />
        </linearGradient>
        <linearGradient id={`${id}-band`}>
          <stop stopColor='#0f1012' />
          <stop offset='.1' stopColor='#343940' />
          <stop offset='.23' stopColor='#535a61' />
          <stop offset='.38' stopColor='#24262a' />
          <stop offset='.51' stopColor='#111217' />
          <stop offset='.77' stopColor='#0d0e11' />
          <stop offset='.94' stopColor='#3b4047' />
          <stop offset='1' stopColor='#111216' />
        </linearGradient>
        <linearGradient id={`${id}-key`} x2='0' y2='1'>
          <stop stopColor='#525860' />
          <stop offset='.105' stopColor='#d0d7da' />
          <stop offset='.185' stopColor='#f3faff' />
          <stop offset='.31' stopColor='#d4dade' />
          <stop offset='.48' stopColor='#b1b9c0' />
          <stop offset='.78' stopColor='#969ca5' />
          <stop offset='.92' stopColor='#898f99' />
          <stop offset='1' stopColor='#616570' />
        </linearGradient>
        <linearGradient id={`${id}-button`} y2='1'>
          <stop stopColor='#f1f5f9' />
          <stop offset='.18' stopColor='#c3cbd1' />
          <stop offset='.55' stopColor='#9ba1aa' />
          <stop offset='.94' stopColor='#858a93' />
          <stop offset='1' stopColor='#686e75' />
        </linearGradient>
        <linearGradient id={`${id}-finish`} x2='0' y2='1'>
          <stop stopColor='#252936' stopOpacity='.68' />
          <stop offset='.004' stopColor='#e0edf7' stopOpacity='.57' />
          <stop offset='.014' stopColor='#fff' stopOpacity='.08' />
          <stop offset='.25' stopColor='#5a6370' stopOpacity='.03' />
          <stop offset='.75' stopColor='#66707c' stopOpacity='.15' />
          <stop offset='.95' stopColor='#545765' stopOpacity='.2' />
          <stop offset='.976' stopColor='#26262b' stopOpacity='.32' />
          <stop offset='1' stopColor='#0c0c13' stopOpacity='.85' />
        </linearGradient>
        <radialGradient id={`${id}-light`} cx='.09' cy='.24' r='.47'>
          <stop stopColor='#fbffff' stopOpacity='.48' />
          <stop offset='.44' stopColor='#e5eef1' stopOpacity='.15' />
          <stop offset='1' stopColor='#d0deea' stopOpacity='0' />
        </radialGradient>
        <radialGradient id={`${id}-bounce`} cx='.33' cy='.95' r='.51'>
          <stop stopColor='#e2eef7' stopOpacity='.35' />
          <stop offset='1' stopColor='#d0d8e5' stopOpacity='0' />
        </radialGradient>
        <radialGradient id={`${id}-plinth`} cx='.54' cy='0' r='.9'>
          <stop offset='.34' stopColor='#010204' />
          <stop offset='.63' stopColor='#050609' stopOpacity='.48' />
          <stop offset='.88' stopColor='#14161c' stopOpacity='.08' />
          <stop offset='1' stopColor='#010104' stopOpacity='.63' />
        </radialGradient>
        <linearGradient id={`${id}-underside`} x2='0' y2='1'>
          <stop stopColor='#18191d' stopOpacity='0' />
          <stop offset='.31' stopColor='#18191d' stopOpacity='.14' />
          <stop offset='.69' stopColor='#090a0c' stopOpacity='.74' />
          <stop offset='1' stopColor='#000' stopOpacity='.89' />
        </linearGradient>
        <filter id={`${id}-grain`} {...filterBounds}>
          <feTurbulence
            type='fractalNoise'
            baseFrequency='.55'
            numOctaves='3'
            stitchTiles='stitch'
            seed='17'
            result='surface'
          />
          <feDiffuseLighting
            in='surface'
            surfaceScale='1.45'
            diffuseConstant='1.15'
            result='relief'
          >
            <feDistantLight azimuth='225' elevation='36' />
          </feDiffuseLighting>
          <feColorMatrix
            in='surface'
            values='2 0 0 0 -.38  2 0 0 0 -.38  2 0 0 0 -.38  0 0 0 0 1'
            result='flecks'
          />
          <feComposite in='relief' in2='flecks' operator='arithmetic' k2='.46' k3='.54' />
        </filter>
        <pattern id={`${id}-texture`} width='144' height='144' patternUnits='userSpaceOnUse'>
          <rect width='144' height='144' fill='#aaa' filter={paint('grain')} />
        </pattern>
        <filter id={`${id}-rounding`}>
          <feGaussianBlur stdDeviation='2.2' />
        </filter>
        <filter id={`${id}-bevel`}>
          <feGaussianBlur stdDeviation='.8' />
        </filter>
        <linearGradient id={`${id}-lip`} x1='1' x2='0'>
          <stop stopColor='#f6fcff' />
          <stop offset='.02' stopColor='#f6fcff' stopOpacity='0' />
          <stop offset='.98' stopColor='#141921' stopOpacity='0' />
          <stop offset='1' stopColor='#141921' stopOpacity='.65' />
        </linearGradient>
        <radialGradient id={`${id}-lamp`} cx='.56' cy='.62' r='.63'>
          <stop stopColor='#f7ffb2' />
          <stop offset='.48' stopColor='#daff3d' />
          <stop offset='.86' stopColor='#9ec422' />
          <stop offset='1' stopColor='#5c6b12' />
        </radialGradient>
        <linearGradient id={`${id}-patina`} x1='.16' y1='0' x2='.31' y2='1'>
          <stop stopColor='#b48a47' stopOpacity='.17' />
          <stop offset='.29' stopColor='#bdaa77' stopOpacity='.085' />
          <stop offset='.74' stopColor='#ac9463' stopOpacity='.055' />
          <stop offset='1' stopColor='#947246' stopOpacity='.16' />
        </linearGradient>
        <clipPath id={`${id}-shell`}>
          <path d={housing} />
        </clipPath>
      </defs>
      <path
        d='M 280 1174 Q 280 1195 316 1205 C 453 1246 777 1246 914 1205 Q 950 1195 950 1174 Z'
        fill={paint('band')}
        stroke='#101013'
        strokeWidth='2'
      />
      <path d={foot} fill={paint('base')} stroke={paint('band')} strokeWidth='2.5' />
      <path d={foot} fill={paint('plinth')} />
      <path d={foot} fill={paint('texture')} opacity='.035' />
      <path d={socket} fill={paint('band')} stroke='#060609' strokeWidth='3' />
      <path d={pivot} fill={paint('base')} />
      <path d={pivot} fill={paint('plinth')} />
      <path d={housing} fill={paint('silver')} />
      <path d={housing} fill={paint('finish')} />
      <path d={housing} fill={paint('light')} />
      <path d={housing} fill={paint('bounce')} />
      <path d={upperRim} fill='none' stroke={paint('rim')} strokeWidth='2' />
      <g clipPath={paint('shell')}>
        <path
          d='M 0 950 Q 26 957 85 957 M 1145 957 Q 1204 957 1230 950'
          stroke='#fff'
          strokeOpacity='.62'
          strokeWidth='4'
          fill='none'
        />
        <path
          d='M 0 948 Q 26 955 85 955 M 1145 955 Q 1204 955 1230 948'
          stroke='#32373f'
          strokeOpacity='.56'
          strokeWidth='3'
          fill='none'
        />
        <path
          d={panel}
          fill='#6e737f'
          fillOpacity='.08'
          stroke='#ecf5fb'
          strokeOpacity='.51'
          strokeWidth='3.5'
        />
        <path
          d={panel}
          fill='none'
          stroke='#50525a'
          strokeWidth='1.9'
          transform='translate(-1 -2)'
        />
        <path d='M 0 1045 Q 615 1078 1230 1045 V 1084 H 0 Z' fill={paint('underside')} />
        <path d={housing} fill={paint('patina')} />
      </g>
      <g fill='none' stroke={paint('rim')} strokeWidth='2' filter={paint('bevel')}>
        <path d='M 0 1052 Q 615 1084 1230 1052' clipPath={paint('shell')} opacity='.65' />
        <path d={`M 1230 1035 ${lowerRim}`} opacity='.45' />
      </g>

      <g transform='translate(132 71) scale(.071)' fill='#aa1830' opacity='.82' fillRule='evenodd'>
        <path d='M280,1 H146 C69,1 56,19 34,77 Q20,115 7,160 C-15,238 10,275 77,279 Q135,283 199,274 L220,206 Q166,218 113,215 C78,213 79,199 96,148 L117,83 Q125,64 148,64 H262 Z' />
        <path d='M354,2 C319,6 299,22 286,46 Q268,84 250,146 C225,228 238,275 317,279 Q356,280 399,279 C462,275 473,248 495,190 Q515,136 525,89 C540,27 517,1 421,1 Q384,0 354,2 Z M395,52 C451,49 451,62 444,89 Q419,184 403,212 C395,229 377,229 353,228 C318,228 314,218 321,186 Q338,117 356,75 C364,57 373,52 395,52 Z' />
        <path d='M495,273 L577,1 H655 Q692,1 700,39 L710,96 L752,42 C782,3 794,1 832,1 H887 L805,273 H728 L788,75 L674,214 H659 L634,74 L573,273 Z' />
        <path d='M836,273 L917,1 H1059 C1124,1 1143,39 1127,102 C1104,181 1064,194 1002,194 H939 L916,273 Z M954,142 H984 C1024,142 1046,127 1056,86 Q1066,47 1033,47 H982 Z' />
        <path d='M1046,273 L1168,69 C1193,26 1209,1 1244,1 H1328 V273 H1254 V209 H1165 L1130,273 Z M1191,163 H1254 V50 Z' />
        <path d='M1442,276 C1354,276 1326,239 1352,148 L1379,65 C1398,10 1416,0 1482,0 H1540 C1620,0 1646,19 1630,79 Q1609,164 1586,223 H1665 L1649,273 H1544 Q1484,273 1455,309 C1460,266 1510,230 1569,224 Q1480,225 1442,276 Z M1491,48 C1464,48 1460,62 1438,132 C1416,202 1411,222 1464,222 C1500,222 1509,206 1524,166 Q1537,126 1547,84 C1553,52 1545,48 1491,48 Z' />
      </g>
      <text
        x='1097'
        y='91'
        textAnchor='end'
        fontSize='21'
        fontStyle='italic'
        fontFamily='Arial, sans-serif'
        fill='#3a3e46'
      >
        FS7600e
      </text>
      <path d={housing} fill={paint('texture')} opacity='.102' />
      <g filter={paint('bevel')}>
        <rect x='101' y='101' width='1028' height='778' rx='27' fill={paint('recess')} />
        <rect x='102' y='103' width='1026' height='774' rx='26' fill={paint('lip')} />
      </g>
      <rect
        x='104'
        y='104'
        width='1022'
        height='772'
        rx='25'
        fill={paint('texture')}
        opacity='.083'
      />
      <rect {...glass} fill='none' stroke='#080b0e' strokeWidth='4' />
      <g fill='#30353b' fontFamily='Verdana, Arial, sans-serif' fontSize='13' textAnchor='middle'>
        <text x='509' y='965'>
          menu
        </text>
        <text x='721' y='965'>
          select
        </text>
        <path
          d='M 574 961 h11 M 645 961 h11 M 650.5 955.5 v11'
          stroke='#30353b'
          strokeWidth='1.8'
        />
      </g>
      <rect x='465' y='973' width='300' height='37' rx='18.5' fill={paint('recess')} />
      <rect
        x='468'
        y='976'
        width='294'
        height='29'
        rx='14.5'
        fill='#323741'
        filter={paint('rounding')}
      />
      <rect x='470' y='978' width='290' height='26' rx='13' fill='#1b1d22' />
      <g fill={paint('key')} stroke={paint('button')} strokeWidth='1.8' strokeLinejoin='round'>
        {keys.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <rect x='473' y='980' width='284' height='22' rx='11' fill={paint('texture')} opacity='.06' />
      <rect x='863' y='980' width='55' height='23' rx='11.5' fill={paint('recess')} />
      <circle cx='930' cy='991' r='39' fill={paint('recess')} />
      <circle cx='930' cy='989' r='34' fill='#262830' />
      <circle
        cx='930'
        cy='990'
        r='31'
        fill={paint('button')}
        stroke={paint('key')}
        strokeWidth='1.8'
      />
      <circle cx='930' cy='990' r='31' fill={paint('texture')} opacity='.083' />
      <g fill='none' strokeLinecap='round' strokeWidth='3.2' opacity='.74'>
        <path d={powerSymbol} stroke='#e2e8ef' transform='translate(-.8 1.5)' />
        <path d={powerSymbol} stroke={paint('engraving')} />
      </g>
      <circle cx='874' cy='990' r='7.5' fill='#47484c' />
      <circle {...lamp} fill={paint('lamp')} />
      <ellipse cx='872' cy='989' rx='2.7' ry='1.6' fill='#fff' opacity='.42' />
      <image href={caseWear} width='1230' height='1084' clipPath={paint('shell')} />
    </svg>
  )
}
