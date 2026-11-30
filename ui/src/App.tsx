import { useAppApi } from '@kirocrew/app-sdk'
import { Card, PageHeader, StatCard, Badge } from '@kirocrew/app-sdk/ui'
import { useState, useEffect, useCallback, useRef } from 'react'

interface Metric {
  label: string
  highlight?: boolean
}

interface Action {
  text: string
  command?: string
}

interface TarotCard {
  position: string
  name: string
  emoji?: string
  file: string
  metrics: Metric[]
  reading: string
  actions: Action[]
  trend: string
  trend_status: 'escalating' | 'new' | 'improving' | 'stable'
}

interface Reading {
  id: string
  date: string
  repository: string
  period: string
  commits_analysed: number
  cards: TarotCard[]
  spread_message: string
  top_priority: string
}

/** One stored cron result. `reading` is null when the agent's data block was missing. */
interface ReadingRecord {
  id: string
  job: string
  kind: 'daily' | 'weekly'
  ran_at: string
  status: string
  reading: Reading | null
  text: string
}

interface JobSummary {
  id: string
  name: string
  cron_expr: string | null
  timezone: string
  project_path: string
  enabled: boolean
}

interface ReadingsResponse {
  readings: ReadingRecord[]
  jobs: JobSummary[]
}

const READINGS_PATH = '/api/apps/commit-oracle/readings'
const POLL_MS = 10_000
const DRAW_TIMEOUT_MS = 6 * 60_000

const cardEmojis: Record<string, string> = {
  'The Tower': '⚡',
  'The Fool': '🃏',
  Strength: '💪',
  Death: '💀',
  'The Hermit': '🏔️',
  'The Lovers': '👥',
  'Wheel of Fortune': '🎡',
  'The Magician': '✨',
  'The Star': '⭐',
  Temperance: '⚖️',
  'The High Priestess': '🌙',
  'The Emperor': '👑',
  'The Chariot': '🏎️',
  Justice: '⚔️',
  'The Moon': '🌑',
  'The Sun': '☀️',
  'The World': '🌍',
  Judgement: '📯',
}

const trendColors: Record<string, string> = {
  escalating: 'bg-red-900/30 text-red-300 border-red-800',
  new: 'bg-indigo-900/30 text-indigo-300 border-indigo-800',
  improving: 'bg-green-900/30 text-green-300 border-green-800',
  stable: 'bg-gray-800/30 text-gray-300 border-gray-700',
}

function emojiFor(card: TarotCard): string {
  return cardEmojis[card.name.replace(/\s*\(.*\)$/, '')] || card.emoji || '🔮'
}

/** "0 9 * * 1-5" -> "Weekdays 09:00". Anything else is shown as written. */
function describeSchedule(job: JobSummary | undefined): string {
  if (!job || !job.cron_expr) return 'Not scheduled'
  const parts = job.cron_expr.trim().split(/\s+/)
  if (parts.length !== 5 || !/^\d+$/.test(parts[0]) || !/^\d+$/.test(parts[1])) return job.cron_expr
  const time = `${parts[1].padStart(2, '0')}:${parts[0].padStart(2, '0')}`
  const days: Record<string, string> = { '1-5': 'Weekdays', '*': 'Daily', '1': 'Mondays' }
  const zone = job.timezone || 'gateway time'
  return `${days[parts[4]] ?? parts[4]} ${time} (${zone})`
}

function formatWhen(iso: string): string {
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString()
}

function errorMessage(err: unknown): string {
  const e = err as { name?: string; status?: number; message?: string; body?: string }
  if (e?.name === 'AppApiPermissionError') {
    return 'The page is not allowed to read its readings yet. Approve the app’s API access on its page in Settings, then reload.'
  }
  if (e?.status === 404) {
    return 'The Commit Oracle backend is not running. Make sure third-party apps are trusted and re-enable the app.'
  }
  if (e?.body) {
    try {
      const parsed = JSON.parse(e.body) as { error?: string }
      if (parsed.error) return parsed.error
    } catch {
      /* not JSON */
    }
  }
  return e?.message || 'Something went wrong talking to the Commit Oracle backend.'
}

function ReadingCards({ reading }: { reading: Reading }) {
  return (
    <>
      <div className="grid gap-4 grid-cols-3">
        {reading.cards.map((card) => (
          <Card key={card.position}>
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="aim">{card.position}</Badge>
              </div>
              <p className="text-2xl mb-1">{emojiFor(card)}</p>
              <h3 className="text-lg font-bold text-gray-100">{card.name}</h3>
              <p className="text-sm text-gray-400 mb-3 font-mono break-all">{card.file}</p>

              <div className="bg-gray-900 rounded p-3 mb-3 border border-gray-800">
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">📊 Metrics</p>
                <ul className="space-y-1">
                  {card.metrics.map((metric, i) => (
                    <li
                      key={i}
                      className={`text-xs ${metric.highlight ? 'text-red-400 font-semibold' : 'text-gray-300'}`}
                    >
                      • {metric.label}
                    </li>
                  ))}
                </ul>
              </div>

              {card.reading && (
                <p className="text-sm text-gray-300 mb-3 italic font-serif">🔮 {card.reading}</p>
              )}

              {card.actions.length > 0 && (
                <div className="bg-gray-900 rounded p-3 mb-3 border border-green-900/50">
                  <p className="text-xs text-green-400 uppercase tracking-wide mb-2">⚡ Actions</p>
                  <ol className="space-y-1 list-decimal list-inside">
                    {card.actions.map((action, i) => (
                      <li key={i} className="text-xs text-gray-300">
                        {action.text}{' '}
                        {action.command && (
                          <code className="bg-gray-800 px-1 rounded text-blue-300 break-all">
                            {action.command}
                          </code>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {card.trend && (
                <span
                  className={`text-xs px-2 py-1 rounded border inline-flex items-center gap-1 ${trendColors[card.trend_status] || ''}`}
                >
                  📈 {card.trend}
                </span>
              )}
            </div>
          </Card>
        ))}
      </div>

      {reading.spread_message && (
        <div className="mt-4 p-4 bg-gray-800 rounded-lg border border-indigo-800">
          <p className="text-sm text-indigo-300 tracking-wide mb-1">━━━ THE SPREAD SPEAKS ━━━</p>
          <p className="text-sm text-gray-200 italic font-serif">{reading.spread_message}</p>
        </div>
      )}

      {reading.top_priority && (
        <div className="mt-3 p-4 bg-red-950/30 rounded-lg border border-red-800 flex items-start gap-3">
          <span className="text-xl">🎯</span>
          <div>
            <p className="text-xs text-red-400 uppercase tracking-wide font-semibold mb-1">
              Top Priority Today
            </p>
            <p className="text-sm text-red-200">{reading.top_priority}</p>
          </div>
        </div>
      )}
    </>
  )
}

export default function CommitOracleDashboard() {
  const api = useAppApi()
  const [records, setRecords] = useState<ReadingRecord[]>([])
  const [jobs, setJobs] = useState<JobSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [drawing, setDrawing] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const latestIdRef = useRef<string | undefined>(undefined)

  const load = useCallback(async (): Promise<ReadingRecord[] | null> => {
    try {
      const data = (await api.get(READINGS_PATH)) as ReadingsResponse
      const list = Array.isArray(data?.readings) ? data.readings : []
      setRecords(list)
      setJobs(Array.isArray(data?.jobs) ? data.jobs : [])
      setError(null)
      latestIdRef.current = list[0]?.id
      return list
    } catch (err) {
      setError(errorMessage(err))
      return null
    } finally {
      setLoading(false)
    }
  }, [api])

  useEffect(() => {
    void load()
  }, [load])

  const drawNow = useCallback(async () => {
    setNotice(null)
    const before = latestIdRef.current
    try {
      await api.post(`${READINGS_PATH}/draw`)
    } catch (err) {
      setNotice(errorMessage(err))
      return
    }
    setDrawing(true)
    setNotice('The cards are being drawn. This usually takes one to three minutes.')
    const started = Date.now()
    const tick = async () => {
      const list = await load()
      if (list && list[0] && list[0].id !== before) {
        setDrawing(false)
        setNotice(null)
        return
      }
      if (Date.now() - started > DRAW_TIMEOUT_MS) {
        setDrawing(false)
        setNotice('No new reading arrived yet. It may still be running; reload in a minute.')
        return
      }
      window.setTimeout(() => void tick(), POLL_MS)
    }
    window.setTimeout(() => void tick(), POLL_MS)
  }, [api, load])

  const latest = records[0]
  const daily = jobs.find((j) => j.name.endsWith('/daily-reading'))
  const needsRepo = !!daily && !daily.project_path
  const issuesSurfaced = records.reduce(
    (sum, r) => sum + (r.reading ? r.reading.cards.filter((c) => c.trend_status === 'escalating').length : 0),
    0
  )

  return (
    <>
      <PageHeader title="🔮 Commit Oracle" subtitle="The cards reveal what the commit history whispers..." />

      <div className="px-6 pb-8">
        <div className="grid gap-3.5 grid-cols-4 mb-6">
          <StatCard label="Total Readings" value={String(records.length)} />
          <StatCard label="Issues Surfaced" value={String(issuesSurfaced)} />
          <StatCard
            label="Latest Reading"
            value={latest ? (latest.reading?.date ?? latest.ran_at.slice(0, 10)) : 'None yet'}
            accent
          />
          <StatCard label="Schedule" value={describeSchedule(daily)} />
        </div>

        <div className="flex items-center gap-3 mb-6">
          <button
            type="button"
            onClick={() => void drawNow()}
            disabled={drawing || needsRepo || !!error}
            className="px-4 py-2 rounded bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {drawing ? 'Drawing…' : '🔮 Draw now'}
          </button>
          {daily?.project_path && (
            <span className="text-xs text-gray-500 font-mono break-all">Reading {daily.project_path}</span>
          )}
        </div>

        {notice && (
          <div className="mb-4 p-3 rounded border border-indigo-800 bg-indigo-950/30 text-sm text-indigo-200">
            {notice}
          </div>
        )}

        {needsRepo && daily && (
          <div className="mb-4 p-3 rounded border border-yellow-800 bg-yellow-950/30 text-sm text-yellow-200">
            Point the readings at a repository first:{' '}
            <code className="bg-gray-800 px-1 rounded">
              kirocrew cron update {daily.id} --project-path /absolute/path/to/repo
            </code>
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 rounded border border-red-800 bg-red-950/30 text-sm text-red-200">{error}</div>
        )}

        {loading && (
          <div className="text-center py-12 text-gray-400">
            <p className="text-2xl mb-2">🔮</p>
            <p>Consulting the cards...</p>
          </div>
        )}

        {!loading && !error && !latest && (
          <div className="text-center py-12 text-gray-400">
            <p className="text-4xl mb-4">🃏</p>
            <p className="text-lg mb-2">No readings yet</p>
            <p className="text-sm">Draw one now, or wait for the scheduled reading.</p>
          </div>
        )}

        {!loading && latest && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-200">
                Latest {latest.kind === 'weekly' ? 'weekly ' : ''}reading — {formatWhen(latest.ran_at)}
              </h2>
              {latest.reading && (
                <span className="text-xs text-gray-500 font-mono">
                  {latest.reading.repository} &bull; {latest.reading.commits_analysed} commits
                </span>
              )}
            </div>

            {latest.reading ? (
              <ReadingCards reading={latest.reading} />
            ) : (
              <Card>
                <pre className="p-4 text-sm text-gray-300 whitespace-pre-wrap font-mono">{latest.text}</pre>
              </Card>
            )}
          </div>
        )}

        {!loading && records.length > 1 && (
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-gray-200 mb-3">Past Readings</h2>
            <div className="space-y-2">
              {records.slice(1).map((record) => (
                <div
                  key={record.id}
                  className="flex items-center gap-3 p-3 bg-gray-800 rounded border border-gray-700"
                >
                  <span className="text-sm text-gray-400 whitespace-nowrap">{formatWhen(record.ran_at)}</span>
                  {record.kind === 'weekly' && <Badge variant="muted">weekly</Badge>}
                  {record.reading ? (
                    <>
                      <div className="flex gap-1">
                        {record.reading.cards.map((card) => (
                          <span key={card.position} title={card.name}>
                            {emojiFor(card)}
                          </span>
                        ))}
                      </div>
                      <span className="text-xs text-gray-500">
                        {record.reading.cards.map((c) => c.name).join(' • ')}
                      </span>
                      {record.reading.top_priority && (
                        <span className="text-xs text-red-400 ml-auto max-w-[240px] text-right truncate">
                          🎯 {record.reading.top_priority}
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="text-xs text-gray-500 truncate">{record.text.split('\n')[0]}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
