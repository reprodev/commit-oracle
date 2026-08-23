import { useAppApi } from '@kirocrew/app-sdk'
import { Card, PageHeader, StatCard, Badge } from '@kirocrew/app-sdk/ui'
import { useState, useEffect } from 'react'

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
  emoji: string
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

export default function RepoTarotDashboard() {
  const api = useAppApi()
  const [readings, setReadings] = useState<Reading[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get('/api/apps/commit-oracle/readings')
      .then((data: Reading[]) => setReadings(data))
      .catch(() => setReadings([]))
      .finally(() => setLoading(false))
  }, [])

  const latestReading = readings[0]
  const totalReadings = readings.length
  const issuesSurfaced = readings.reduce(
    (sum, r) => sum + r.cards.filter((c) => c.trend_status === 'escalating').length,
    0
  )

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

  return (
    <>
      <PageHeader
        title="🔮 Repo Tarot Reader"
        subtitle="The cards reveal what the commit history whispers..."
      />

      <div className="px-6 pb-8">
        {/* Stats Row */}
        <div className="grid gap-3.5 grid-cols-4 mb-6">
          <StatCard label="Total Readings" value={String(totalReadings)} />
          <StatCard label="Issues Surfaced" value={String(issuesSurfaced)} />
          <StatCard
            label="Latest Reading"
            value={latestReading ? latestReading.date : 'None yet'}
            accent
          />
          <StatCard label="Next Reading" value="Mon 9:00 AM" />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12 text-gray-400">
            <p className="text-2xl mb-2">🔮</p>
            <p>Consulting the cards...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !latestReading && (
          <div className="text-center py-12 text-gray-400">
            <p className="text-4xl mb-4">🃏</p>
            <p className="text-lg mb-2">No readings yet</p>
            <p className="text-sm">
              Ask the tarot reader to perform a reading, or wait for the daily
              cron at 9 AM.
            </p>
            <p className="text-sm mt-2 text-gray-500">
              Try: &quot;Read my tarot&quot; or &quot;Perform a tarot reading on
              this repo&quot;
            </p>
          </div>
        )}

        {/* Latest Reading */}
        {!loading && latestReading && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-200">
                Latest Reading — {latestReading.date}
              </h2>
              <span className="text-xs text-gray-500 font-mono">
                {latestReading.repository} &bull;{' '}
                {latestReading.commits_analysed} commits
              </span>
            </div>

            {/* Three Cards */}
            <div className="grid gap-4 grid-cols-3">
              {latestReading.cards.map((card) => (
                <Card key={card.position}>
                  <div className="p-4">
                    {/* Position Badge */}
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline">{card.position}</Badge>
                    </div>

                    {/* Card Identity */}
                    <p className="text-2xl mb-1">
                      {cardEmojis[card.name] || '🔮'}
                    </p>
                    <h3 className="text-lg font-bold text-gray-100">
                      {card.name}
                    </h3>
                    <p className="text-sm text-gray-400 mb-3 font-mono">
                      {card.file}
                    </p>

                    {/* Metrics */}
                    <div className="bg-gray-900 rounded p-3 mb-3 border border-gray-800">
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">
                        📊 Metrics
                      </p>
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

                    {/* Reading */}
                    <p className="text-sm text-gray-300 mb-3 italic font-serif">
                      🔮 {card.reading}
                    </p>

                    {/* Actions */}
                    <div className="bg-gray-900 rounded p-3 mb-3 border border-green-900/50">
                      <p className="text-xs text-green-400 uppercase tracking-wide mb-2">
                        ⚡ Actions
                      </p>
                      <ol className="space-y-1 list-decimal list-inside">
                        {card.actions.map((action, i) => (
                          <li key={i} className="text-xs text-gray-300">
                            {action.command ? (
                              <>
                                {action.text}{' '}
                                <code className="bg-gray-800 px-1 rounded text-blue-300">
                                  {action.command}
                                </code>
                              </>
                            ) : (
                              action.text
                            )}
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Trend */}
                    <span
                      className={`text-xs px-2 py-1 rounded border inline-flex items-center gap-1 ${trendColors[card.trend_status] || ''}`}
                    >
                      📈 {card.trend}
                    </span>
                  </div>
                </Card>
              ))}
            </div>

            {/* Spread Message */}
            {latestReading.spread_message && (
              <div className="mt-4 p-4 bg-gray-800 rounded-lg border border-indigo-800">
                <p className="text-sm text-indigo-300 tracking-wide mb-1">
                  ━━━ THE SPREAD SPEAKS ━━━
                </p>
                <p className="text-sm text-gray-200 italic font-serif">
                  {latestReading.spread_message}
                </p>
              </div>
            )}

            {/* Top Priority */}
            {latestReading.top_priority && (
              <div className="mt-3 p-4 bg-red-950/30 rounded-lg border border-red-800 flex items-start gap-3">
                <span className="text-xl">🎯</span>
                <div>
                  <p className="text-xs text-red-400 uppercase tracking-wide font-semibold mb-1">
                    Top Priority Today
                  </p>
                  <p className="text-sm text-red-200">
                    {latestReading.top_priority}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Reading History */}
        {!loading && readings.length > 1 && (
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-gray-200 mb-3">
              Past Readings
            </h2>
            <div className="space-y-2">
              {readings.slice(1).map((reading) => (
                <div
                  key={reading.id}
                  className="flex items-center gap-3 p-3 bg-gray-800 rounded border border-gray-700"
                >
                  <span className="text-sm text-gray-400">{reading.date}</span>
                  <div className="flex gap-1">
                    {reading.cards.map((card) => (
                      <span key={card.position} title={card.name}>
                        {cardEmojis[card.name] || '🔮'}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-gray-500">
                    {reading.cards.map((c) => c.name).join(' • ')}
                  </span>
                  {reading.top_priority && (
                    <span className="text-xs text-red-400 ml-auto max-w-[200px] text-right truncate">
                      🎯 {reading.top_priority}
                    </span>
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
