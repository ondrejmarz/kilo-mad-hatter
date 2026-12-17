import type { Locale } from '../model'
import { translator } from './data'
export type Point = { date: string; value: number }
export type Rank = { label: string; radius: number }
type Axis = { name: string; best?: Rank; current?: Rank }
export function Radar({ axes, locale }: { axes: Axis[]; locale: Locale }) {
  const t = translator(locale)
  function xy(i: number, r: number) {
    const a = (i * 2 * Math.PI) / axes.length
    return [120 + 92 * r * Math.sin(a), 120 - 92 * r * Math.cos(a)]
  }
  return (
    <>
      <svg viewBox="0 0 240 240" aria-hidden="true">
        {[0.2, 0.4, 0.6, 0.8, 1].map((r) => (
          <polygon
            key={r}
            points={axes.map((_, i) => xy(i, r)).join(' ')}
            stroke="currentColor"
            opacity=".24"
            fill="none"
          />
        ))}
        {axes.map((_, i) => (
          <text
            key={i}
            x={xy(i, 1.17)[0]}
            y={xy(i, 1.17)[1] + 5}
            textAnchor="middle"
            fill="currentColor"
          >
            {i + 1}
          </text>
        ))}
        {(['current', 'best'] as const).map((k) =>
          axes.map((axis, i) => {
            const a = axis[k],
              b = axes[(i + 1) % axes.length][k]
            if (!a) return null
            const p = xy(i, a.radius),
              color = k === 'best' ? 'currentColor' : 'var(--green)'
            return (
              <g key={k + i}>
                {b && (
                  <>
                    <polygon
                      points={['120,120', p, xy(i + 1, b.radius)].join(' ')}
                      fill={k === 'best' ? 'none' : color}
                      opacity=".45"
                    />
                    <polyline
                      points={[p, xy(i + 1, b.radius)].join(' ')}
                      stroke={color}
                      strokeWidth="2"
                    />
                  </>
                )}
                <circle cx={p[0]} cy={p[1]} r={k === 'best' ? 4 : 2} stroke={color} fill="none" />
              </g>
            )
          }),
        )}
      </svg>
      <b>
        {t('history')} / {t('form')}
      </b>
      <ol>
        {axes.map((a, i) => (
          <li key={i}>
            {a.name} · {a.best?.label ?? '—'} / {a.current?.label ?? '—'}
          </li>
        ))}
      </ol>
    </>
  )
}
export function Trend({ points, format }: { points: Point[]; format: (p: Point) => string }) {
  if (!points.length) return null
  const values = points.map((p) => p.value),
    min = Math.min(...values),
    range = Math.max(...values) - min
  const start = Date.parse(points[0].date),
    duration = Date.parse(points[points.length - 1].date) - start
  const coords = points.map((p) => [
    6 + (288 * (Date.parse(p.date) - start)) / (duration || 1),
    range ? 94 - (88 * (p.value - min)) / range : 50,
  ])
  return (
    <details open>
      <summary>{format(points[points.length - 1])}</summary>
      <svg viewBox="0 0 300 100" aria-hidden="true">
        <polyline points={coords.join(' ')} fill="none" stroke="var(--green)" strokeWidth="3" />
        {coords.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill="currentColor" />
        ))}
      </svg>
      <div className="ku-scroll">
        {points.map((p, i) => (
          <div key={i}>{format(p)}</div>
        ))}
      </div>
    </details>
  )
}
