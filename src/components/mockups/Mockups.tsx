/**
 * Illustrative product UI previews, drawn as scalable SVG so they stay crisp
 * at any size. All names and figures are fictional placeholder UI content.
 */
import type { ReactNode } from 'react'
import type { ProjectMock } from '../../data/content'

const C = {
  bg: '#0b0b0b',
  panel: '#121212',
  panel2: '#161616',
  line: 'rgba(232,227,218,0.08)',
  ivory: '#e8e3da',
  mist: '#a39e96',
  graphite: '#6b6760',
  gold: '#c9a66b',
  goldBright: '#d8b77d',
}

const W = 960
const H = 600

/** Build a smooth-ish polyline path for a series within a box. */
function series(data: number[], x: number, y: number, w: number, h: number, max = Math.max(...data), min = Math.min(...data)) {
  const step = w / (data.length - 1)
  return data
    .map((v, i) => {
      const px = x + i * step
      const py = y + h - ((v - min) / (max - min || 1)) * h
      return `${i ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`
    })
    .join(' ')
}

function T({
  x,
  y,
  size = 11,
  fill = C.mist,
  weight = 400,
  anchor = 'start',
  display = false,
  children,
  ls,
}: {
  x: number
  y: number
  size?: number
  fill?: string
  weight?: number
  anchor?: 'start' | 'middle' | 'end'
  display?: boolean
  ls?: number
  children: ReactNode
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill={fill}
      fontWeight={weight}
      textAnchor={anchor}
      letterSpacing={ls}
      fontFamily={display ? 'Sora Variable, Sora, sans-serif' : 'Inter Variable, Inter, sans-serif'}
    >
      {children}
    </text>
  )
}

function Panel({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={C.panel} stroke={C.line} />
      {children}
    </g>
  )
}

function Browser({ url, id, children }: { url: string; id: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={`Illustrative interface preview — ${url}`}>
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f3dfb4" />
          <stop offset=".5" stopColor="#c9a66b" />
          <stop offset="1" stopColor="#8e7044" />
        </linearGradient>
        <linearGradient id={`${id}-fade`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#c9a66b" stopOpacity=".32" />
          <stop offset="1" stopColor="#c9a66b" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <rect width={W} height={H} rx="10" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        <rect width={W} height={H} fill={C.bg} />
        <rect width={W} height="36" fill="#0f0f0f" />
        <line x1="0" x2={W} y1="36" y2="36" stroke={C.line} />
        {[20, 36, 52].map((cx) => (
          <circle key={cx} cx={cx} cy="18" r="4.5" fill="#262626" />
        ))}
        <rect x="330" y="9" width="300" height="18" rx="9" fill="#171717" />
        <T x={480} y={22} size={10} fill={C.graphite} anchor="middle">
          {url}
        </T>
        {children}
      </g>
      <rect x=".5" y=".5" width={W - 1} height={H - 1} rx="10" fill="none" stroke="rgba(232,227,218,0.12)" />
    </svg>
  )
}

/* ---------------------------------------------------------------- Finova */
function Finova() {
  const data = [42, 44, 41, 47, 52, 50, 55, 53, 58, 62, 60, 66, 64, 70, 74, 71, 78, 83, 80, 88]
  const line = series(data, 96, 210, 540, 190)
  return (
    <Browser url="finova.app/portfolio" id="fin">
      {/* sidebar */}
      <rect x="0" y="36" width="64" height="564" fill="#0e0e0e" />
      <line x1="64" x2="64" y1="36" y2="600" stroke={C.line} />
      <rect x="20" y="56" width="24" height="24" rx="6" fill="url(#fin-gold)" />
      {[110, 150, 190, 230, 270].map((y, i) => (
        <rect key={y} x="24" y={y} width="16" height="16" rx="4" fill="none" stroke={i === 0 ? C.gold : C.graphite} strokeWidth="1.3" />
      ))}

      <T x={96} y={78} size={12} fill={C.mist}>Good morning, Alex</T>
      <T x={96} y={110} size={10} fill={C.graphite} ls={1.5}>TOTAL BALANCE</T>
      <T x={96} y={148} size={32} fill={C.ivory} display weight={300}>$248,390.12</T>
      <rect x="330" y="128" width="96" height="24" rx="12" fill="rgba(201,166,107,0.12)" />
      <T x={378} y={144} size={10.5} fill={C.goldBright} anchor="middle">▲ 2.4% month</T>

      {['1D', '1W', '1M', '1Y', 'ALL'].map((t, i) => (
        <g key={t}>
          {i === 2 && <rect x={448 + i * 38} y="128" width="34" height="22" rx="11" fill={C.panel2} stroke={C.line} />}
          <T x={465 + i * 38} y={143} size={10} fill={i === 2 ? C.ivory : C.graphite} anchor="middle">{t}</T>
        </g>
      ))}

      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="96" x2="636" y1={210 + i * 63} y2={210 + i * 63} stroke={C.line} strokeDasharray="2 4" />
      ))}
      <path d={`${line} L636 400 L96 400 Z`} fill="url(#fin-fade)" />
      <path d={line} fill="none" stroke={C.goldBright} strokeWidth="2" />
      <circle cx="636" cy={210 + 190 - ((88 - 41) / 47) * 190} r="5" fill={C.goldBright} />
      <circle cx="636" cy={210 + 190 - ((88 - 41) / 47) * 190} r="11" fill={C.gold} fillOpacity=".15" />

      {/* bottom tiles */}
      <Panel x={96} y={430} w={170} h={140}>
        <T x={114} y={458} size={10} fill={C.graphite} ls={1}>SAVINGS GOAL</T>
        <T x={114} y={492} size={20} fill={C.ivory} display weight={300}>72%</T>
        <rect x="114" y="520" width="134" height="5" rx="2.5" fill="#222" />
        <rect x="114" y="520" width="96" height="5" rx="2.5" fill="url(#fin-gold)" />
        <T x={114} y={550} size={10} fill={C.mist}>Home — $36k of $50k</T>
      </Panel>
      <Panel x={281} y={430} w={170} h={140}>
        <T x={299} y={458} size={10} fill={C.graphite} ls={1}>SPENDING</T>
        {[30, 48, 36, 60, 44, 70, 52].map((h, i) => (
          <rect key={i} x={300 + i * 19} y={555 - h} width="10" height={h} rx="2" fill={i === 5 ? C.gold : '#2a2a2a'} />
        ))}
      </Panel>
      <Panel x={466} y={430} w={170} h={140}>
        <T x={484} y={458} size={10} fill={C.graphite} ls={1}>ALLOCATION</T>
        <circle cx="551" cy="518" r="34" fill="none" stroke="#242424" strokeWidth="9" />
        <circle cx="551" cy="518" r="34" fill="none" stroke={C.gold} strokeWidth="9" strokeDasharray="130 214" transform="rotate(-90 551 518)" />
        <circle cx="551" cy="518" r="34" fill="none" stroke={C.ivory} strokeOpacity=".5" strokeWidth="9" strokeDasharray="44 214" strokeDashoffset="-134" transform="rotate(-90 551 518)" />
      </Panel>

      {/* card + activity */}
      <rect x="666" y="64" width="264" height="160" rx="14" fill="url(#fin-gold)" />
      <rect x="666" y="64" width="264" height="160" rx="14" fill="url(#fin-fade)" opacity=".4" />
      <T x={688} y={98} size={13} fill="#1a140b" display weight={600} ls={4}>FINOVA</T>
      <rect x="688" y="120" width="34" height="26" rx="5" fill="#1a140b" fillOpacity=".25" />
      <T x={688} y={196} size={13} fill="#1a140b" ls={2}>•••• •••• •••• 4921</T>
      <T x={908} y={98} size={10} fill="#1a140b" anchor="end">Platinum</T>

      <T x={666} y={262} size={10} fill={C.graphite} ls={1.5}>RECENT ACTIVITY</T>
      {[
        ['Atelier Coffee', '−$6.40'],
        ['Salary — Northwind', '+$8,200'],
        ['Index Fund', '−$1,500'],
        ['Transit Pass', '−$92.00'],
        ['Dividend', '+$214.37'],
      ].map(([n, a], i) => (
        <g key={n}>
          <circle cx="682" cy={296 + i * 56} r="15" fill={C.panel2} stroke={C.line} />
          <T x={708} y={300 + i * 56} size={12} fill={C.ivory}>{n}</T>
          <T x={930} y={300 + i * 56} size={12} fill={a.startsWith('+') ? C.goldBright : C.mist} anchor="end">{a}</T>
          <line x1="666" x2="930" y1={324 + i * 56} y2={324 + i * 56} stroke={C.line} />
        </g>
      ))}
    </Browser>
  )
}

/* ----------------------------------------------------------------- Nexus */
function Nexus() {
  const bars = [52, 61, 48, 70, 66, 74, 82, 77, 88, 84, 93, 104]
  return (
    <Browser url="app.nexus.io/overview" id="nex">
      <rect x="0" y="36" width="196" height="564" fill="#0e0e0e" />
      <line x1="196" x2="196" y1="36" y2="600" stroke={C.line} />
      <rect x="22" y="58" width="22" height="22" rx="5" fill="none" stroke={C.gold} strokeWidth="1.5" />
      <rect x="28" y="64" width="10" height="10" rx="2" fill={C.gold} />
      <T x={54} y={74} size={14} fill={C.ivory} display weight={500}>Nexus</T>
      {['Overview', 'Projects', 'Teams', 'Workflows', 'Reports', 'Integrations', 'Settings'].map((n, i) => (
        <g key={n}>
          {i === 0 && <rect x="12" y={106 + i * 38} width="172" height="30" rx="6" fill={C.panel2} />}
          {i === 0 && <rect x="12" y={113} width="2.5" height="16" rx="1" fill={C.gold} />}
          <rect x="26" y={115 + i * 38} width="12" height="12" rx="3" fill="none" stroke={i === 0 ? C.gold : C.graphite} />
          <T x={50} y={125 + i * 38} size={12} fill={i === 0 ? C.ivory : C.mist}>{n}</T>
        </g>
      ))}
      <circle cx="36" cy="560" r="13" fill="#2a2a2a" />
      <T x={58} y={557} size={11} fill={C.ivory}>Jordan Lee</T>
      <T x={58} y={572} size={9.5} fill={C.graphite}>Admin</T>

      <T x={224} y={80} size={19} fill={C.ivory} display weight={400}>Operations overview</T>
      <rect x="640" y="60" width="200" height="30" rx="6" fill={C.panel} stroke={C.line} />
      <T x={656} y={79} size={10.5} fill={C.graphite}>Search workspace…  ⌘K</T>
      {[870, 892, 914].map((cx, i) => (
        <circle key={cx} cx={cx} cy="75" r="12" fill={['#2a2a2a', '#3a3226', '#1f1f1f'][i]} stroke={C.bg} strokeWidth="2" />
      ))}

      {[
        ['Active projects', '128', '+12'],
        ['Uptime', '99.98%', '30d'],
        ['Open tickets', '42', '−8'],
        ['Deploys / week', '316', '+24'],
      ].map(([l, v, d], i) => {
        const x = 224 + i * 180
        const sp = [3, 5, 4, 6, 5, 7, 6, 8].map((n) => n + ((i * 3) % 4))
        return (
          <Panel key={l} x={x} y={108} w={168} h={88}>
            <T x={x + 16} y={132} size={10} fill={C.graphite} ls={0.5}>{l}</T>
            <T x={x + 16} y={168} size={22} fill={C.ivory} display weight={300}>{v}</T>
            <T x={x + 152} y={132} size={10} fill={C.goldBright} anchor="end">{d}</T>
            <path d={series(sp, x + 96, 160, 56, 20)} fill="none" stroke={i === 1 ? C.gold : C.graphite} strokeWidth="1.4" />
          </Panel>
        )
      })}

      <Panel x={224} y={212} w={428} h={226}>
        <T x={242} y={238} size={12} fill={C.ivory}>Delivery throughput</T>
        <T x={634} y={238} size={10} fill={C.graphite} anchor="end">Last 12 months</T>
        {[0, 1, 2].map((i) => (
          <line key={i} x1="242" x2="634" y1={280 + i * 50} y2={280 + i * 50} stroke={C.line} strokeDasharray="2 4" />
        ))}
        {bars.map((b, i) => (
          <rect key={i} x={248 + i * 32.5} y={418 - b * 1.25} width="18" height={b * 1.25} rx="3" fill={i === bars.length - 1 ? 'url(#nex-gold)' : '#262626'} />
        ))}
      </Panel>

      <Panel x={664} y={212} w={272} h={226}>
        <T x={682} y={238} size={12} fill={C.ivory}>Team capacity</T>
        {[
          ['Platform', 0.82],
          ['Mobile', 0.64],
          ['Data', 0.91],
          ['Design', 0.48],
          ['QA', 0.7],
        ].map(([n, v], i) => (
          <g key={n as string}>
            <T x={682} y={276 + i * 34} size={11} fill={C.mist}>{n as string}</T>
            <rect x="752" y={268 + i * 34} width="164" height="6" rx="3" fill="#222" />
            <rect x="752" y={268 + i * 34} width={164 * (v as number)} height="6" rx="3" fill={(v as number) > 0.85 ? C.gold : '#4a463f'} />
          </g>
        ))}
      </Panel>

      <Panel x={224} y={452} w={712} h={128}>
        {['Service', 'Status', 'Latency', 'Owner'].map((h, i) => (
          <T key={h} x={242 + [0, 260, 420, 560][i]} y={476} size={10} fill={C.graphite} ls={1}>{h.toUpperCase()}</T>
        ))}
        {[
          ['payments-gateway', 'Healthy', '84 ms', 'Platform', C.gold],
          ['identity-service', 'Healthy', '41 ms', 'Platform', C.gold],
          ['report-builder', 'Degraded', '312 ms', 'Data', C.ivory],
        ].map(([s, st, l, o, col], i) => (
          <g key={s}>
            <line x1="242" x2="918" y1={488 + i * 30} y2={488 + i * 30} stroke={C.line} />
            <T x={242} y={507 + i * 30} size={11.5} fill={C.ivory}>{s}</T>
            <circle cx="506" cy={503 + i * 30} r="3.5" fill={col} />
            <T x={516} y={507 + i * 30} size={11.5} fill={C.mist}>{st}</T>
            <T x={662} y={507 + i * 30} size={11.5} fill={C.mist}>{l}</T>
            <T x={802} y={507 + i * 30} size={11.5} fill={C.mist}>{o}</T>
          </g>
        ))}
      </Panel>
    </Browser>
  )
}

/* ---------------------------------------------------------------- Lumina */
function Lumina() {
  const hist = [40, 46, 43, 52, 49, 58, 55, 61, 59, 66]
  const fc = [66, 70, 68, 75, 79, 77, 84]
  const all = [...hist, ...fc]
  const x0 = 60
  const w = 520
  const step = w / (all.length - 1)
  const y = (v: number) => 380 - ((v - 35) / 65) * 170
  const hPath = hist.map((v, i) => `${i ? 'L' : 'M'}${x0 + i * step} ${y(v)}`).join(' ')
  const fPath = fc.map((v, i) => `${i ? 'L' : 'M'}${x0 + (i + hist.length - 1) * step} ${y(v)}`).join(' ')
  const band =
    fc.map((v, i) => `${i ? 'L' : 'M'}${x0 + (i + hist.length - 1) * step} ${y(v + 2 + i * 0.8)}`).join(' ') +
    ' ' +
    [...fc].reverse().map((v, j) => {
      const i = fc.length - 1 - j
      return `L${x0 + (i + hist.length - 1) * step} ${y(v - 2 - i * 0.8)}`
    }).join(' ') + ' Z'
  const todayX = x0 + (hist.length - 1) * step

  return (
    <Browser url="lumina.ai/insights" id="lum">
      <circle cx="44" cy="68" r="9" fill="none" stroke={C.gold} strokeWidth="1.4" />
      <circle cx="44" cy="68" r="3" fill={C.goldBright} />
      <T x={62} y={73} size={14} fill={C.ivory} display weight={500}>Lumina</T>
      {['Insights', 'Datasets', 'Models', 'Alerts'].map((n, i) => (
        <T key={n} x={180 + i * 84} y={73} size={11.5} fill={i === 0 ? C.ivory : C.graphite}>{n}</T>
      ))}
      <rect x="180" y="82" width="46" height="1.5" fill={C.gold} />
      <line x1="0" x2={W} y1="98" y2="98" stroke={C.line} />

      {/* prompt */}
      <rect x="40" y="118" width="560" height="44" rx="22" fill={C.panel} stroke="rgba(201,166,107,0.35)" />
      <path d="M64 132l2.4 6.6 6.6 2.4-6.6 2.4-2.4 6.6-2.4-6.6-6.6-2.4 6.6-2.4z" fill={C.goldBright} />
      <T x={84} y={145} size={12.5} fill={C.ivory}>Forecast demand for Q3 by region and flag anomalies</T>
      <circle cx="576" cy="140" r="14" fill="url(#lum-gold)" />
      <T x={576} y={144.5} size={12} fill="#1a140b" anchor="middle" weight={700}>↑</T>

      <Panel x={40} y={178} w={560} h={262}>
        <T x={60} y={206} size={12} fill={C.ivory}>Demand forecast · EMEA</T>
        <T x={580} y={206} size={10} fill={C.graphite} anchor="end">92% confidence</T>
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1="60" x2="580" y1={232 + i * 50} y2={232 + i * 50} stroke={C.line} strokeDasharray="2 4" />
        ))}
        <path d={band} fill={C.gold} fillOpacity=".12" />
        <path d={hPath} fill="none" stroke={C.ivory} strokeOpacity=".75" strokeWidth="1.8" />
        <path d={fPath} fill="none" stroke={C.goldBright} strokeWidth="2" strokeDasharray="6 5" />
        <line x1={todayX} x2={todayX} y1="222" y2="400" stroke={C.gold} strokeOpacity=".5" />
        <T x={todayX + 6} y={232} size={9.5} fill={C.gold}>TODAY</T>
        <circle cx={x0 + 4 * step} cy={y(49)} r="7" fill="none" stroke={C.goldBright} />
        <circle cx={x0 + 4 * step} cy={y(49)} r="2.5" fill={C.goldBright} />
        <T x={60} y={424} size={10} fill={C.graphite}>Apr</T>
        <T x={320} y={424} size={10} fill={C.graphite} anchor="middle">Jul</T>
        <T x={580} y={424} size={10} fill={C.graphite} anchor="end">Sep</T>
      </Panel>

      {/* AI summary */}
      <Panel x={40} y={456} w={560} h={124}>
        <rect x="58" y="474" width="22" height="22" rx="11" fill="rgba(201,166,107,0.14)" />
        <path d="M69 479l1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6 4.4-1.6z" fill={C.goldBright} />
        <T x={92} y={490} size={12} fill={C.ivory}>Demand in EMEA is projected to rise steadily through September,</T>
        <T x={92} y={510} size={12} fill={C.ivory}>led by enterprise renewals. One anomaly detected in late April.</T>
        {['Explain drivers', 'Compare regions', 'Export report'].map((c, i) => (
          <g key={c}>
            <rect x={92 + i * 132} y="532" width="120" height="28" rx="14" fill="none" stroke={C.line} />
            <T x={152 + i * 132} y={550} size={10.5} fill={C.mist} anchor="middle">{c}</T>
          </g>
        ))}
      </Panel>

      {/* signals + heatmap */}
      <Panel x={620} y={118} w={300} h={226}>
        <T x={638} y={146} size={12} fill={C.ivory}>Leading signals</T>
        {[
          ['Renewal rate', 0.86],
          ['Pipeline velocity', 0.72],
          ['Seasonality', 0.58],
          ['Pricing index', 0.41],
          ['Support volume', 0.27],
        ].map(([n, v], i) => (
          <g key={n as string}>
            <T x={638} y={182 + i * 34} size={11} fill={C.mist}>{n as string}</T>
            <rect x="780" y={174 + i * 34} width="100" height="5" rx="2.5" fill="#222" />
            <rect x="780" y={174 + i * 34} width={100 * (v as number)} height="5" rx="2.5" fill={i < 2 ? C.gold : '#4a463f'} />
            <T x={904} y={182 + i * 34} size={10.5} fill={i < 2 ? C.goldBright : C.graphite} anchor="end">{(v as number).toFixed(2)}</T>
          </g>
        ))}
      </Panel>
      <Panel x={620} y={358} w={300} h={222}>
        <T x={638} y={386} size={12} fill={C.ivory}>Regional intensity</T>
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 8 }).map((__, c) => {
            const v = (Math.sin(r * 1.7 + c * 0.9) + 1) / 2
            return (
              <rect key={`${r}-${c}`} x={638 + c * 33} y={404 + r * 33} width="28" height="28" rx="4" fill={C.gold} fillOpacity={0.06 + v * 0.7} />
            )
          }),
        )}
      </Panel>
    </Browser>
  )
}

/* --------------------------------------------------------------- Elevate */
function Phone({ x, y, children, id }: { x: number; y: number; children: ReactNode; id: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="232" height="480" rx="34" fill="#151515" stroke="rgba(232,227,218,0.16)" />
      <clipPath id={id}>
        <rect x="8" y="8" width="216" height="464" rx="27" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x="8" y="8" width="216" height="464" fill="#0c0c0c" />
        {children}
      </g>
      <rect x="86" y="18" width="60" height="16" rx="8" fill="#000" />
    </g>
  )
}

function Elevate() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Illustrative mobile commerce interface preview">
      <defs>
        <radialGradient id="ele-orb" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#fbecc8" />
          <stop offset=".45" stopColor="#c9a66b" />
          <stop offset="1" stopColor="#3b2d19" />
        </radialGradient>
        <linearGradient id="ele-col" x1="0" x2="1">
          <stop offset="0" stopColor="#5a4428" />
          <stop offset=".45" stopColor="#d8b77d" />
          <stop offset="1" stopColor="#4a381f" />
        </linearGradient>
        <linearGradient id="ele-gold" x1="0" x2="1">
          <stop offset="0" stopColor="#a7834f" />
          <stop offset=".5" stopColor="#d8b77d" />
          <stop offset="1" stopColor="#a7834f" />
        </linearGradient>
        <radialGradient id="ele-stage" cx=".5" cy=".45" r=".6">
          <stop offset="0" stopColor="#1d1a15" />
          <stop offset="1" stopColor="#0b0b0b" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#ele-stage)" />
      <circle cx="480" cy="300" r="250" fill="none" stroke="rgba(232,227,218,0.06)" />
      <circle cx="480" cy="300" r="180" fill="none" stroke="rgba(201,166,107,0.12)" strokeDasharray="2 6" />

      {/* product detail */}
      <Phone x={250} y={60} id="ele-p1">
        <rect x="8" y="8" width="216" height="270" fill="#141210" />
        <ellipse cx="116" cy="236" rx="56" ry="9" fill="#000" opacity=".5" />
        <rect x="88" y="150" width="56" height="86" fill="url(#ele-col)" />
        <ellipse cx="116" cy="236" rx="28" ry="5" fill="#4a381f" />
        <circle cx="116" cy="118" r="40" fill="url(#ele-orb)" />
        <T x={24} y={56} size={10} fill={C.mist}>←</T>
        <T x={208} y={56} size={10} fill={C.mist} anchor="end">♡</T>
        <T x={24} y={308} size={9} fill={C.gold} ls={2}>NEW · OBJECTS</T>
        <T x={24} y={334} size={18} fill={C.ivory} display weight={400}>Aurum Vessel</T>
        <T x={24} y={356} size={11} fill={C.mist}>Hand-finished brass, 24 cm</T>
        <T x={208} y={334} size={15} fill={C.ivory} anchor="end" display weight={300}>$240</T>
        {['#c9a66b', '#e8e3da', '#3a3a3a'].map((c, i) => (
          <circle key={c} cx={32 + i * 24} cy="384" r="8" fill={c} stroke={i === 0 ? C.ivory : 'none'} strokeWidth="1.2" />
        ))}
        <rect x="24" y="412" width="184" height="42" rx="21" fill="url(#ele-gold)" />
        <T x={116} y={438} size={11} fill="#1a140b" anchor="middle" weight={600} ls={2}>ADD TO BAG</T>
      </Phone>

      {/* catalogue */}
      <Phone x={510} y={100} id="ele-p2">
        <T x={24} y={68} size={9} fill={C.gold} ls={2}>ELEVATE</T>
        <T x={24} y={92} size={17} fill={C.ivory} display weight={400}>New Arrivals</T>
        {['All', 'Objects', 'Lighting', 'Textiles'].map((t, i) => (
          <g key={t}>
            <rect x={24 + i * 48} y="106" width="44" height="22" rx="11" fill={i === 0 ? C.ivory : 'none'} stroke={i === 0 ? 'none' : C.line} />
            <T x={46 + i * 48} y={121} size={9} fill={i === 0 ? '#0b0b0b' : C.mist} anchor="middle">{t}</T>
          </g>
        ))}
        {[0, 1, 2, 3].map((i) => {
          const cx = 24 + (i % 2) * 96
          const cy = 142 + Math.floor(i / 2) * 160
          return (
            <g key={i}>
              <rect x={cx} y={cy} width="88" height="110" rx="10" fill="#151310" />
              {i % 2 === 0 ? (
                <circle cx={cx + 44} cy={cy + 55} r="22" fill="url(#ele-orb)" opacity={i ? 0.8 : 1} />
              ) : (
                <rect x={cx + 32} y={cy + 28} width="24" height="56" rx="12" fill="url(#ele-col)" />
              )}
              <rect x={cx} y={cy + 120} width={60 - i * 6} height="6" rx="3" fill="#3a3a3a" />
              <rect x={cx} y={cy + 132} width="30" height="6" rx="3" fill={C.gold} fillOpacity=".6" />
            </g>
          )
        })}
      </Phone>

      {/* floating checkout toast */}
      <g transform="translate(92 410)">
        <rect width="196" height="64" rx="12" fill="#121212" stroke="rgba(201,166,107,0.35)" />
        <circle cx="30" cy="32" r="14" fill="rgba(201,166,107,0.15)" />
        <path d="M24 32l4.5 4.5L37 28" fill="none" stroke={C.goldBright} strokeWidth="1.8" />
        <T x={54} y={29} size={11.5} fill={C.ivory}>Order confirmed</T>
        <T x={54} y={46} size={10} fill={C.graphite}>One-tap checkout · 1.2s</T>
      </g>
      <g transform="translate(752 120)">
        <rect width="150" height="56" rx="12" fill="#121212" stroke={C.line} />
        <T x={18} y={24} size={9.5} fill={C.graphite} ls={1}>IN YOUR BAG</T>
        <T x={18} y={43} size={13} fill={C.ivory} display weight={300}>2 items · $410</T>
      </g>
    </svg>
  )
}

export function ProjectMockup({ id }: { id: ProjectMock }) {
  switch (id) {
    case 'finova':
      return <Finova />
    case 'nexus':
      return <Nexus />
    case 'lumina':
      return <Lumina />
    case 'elevate':
      return <Elevate />
  }
}
