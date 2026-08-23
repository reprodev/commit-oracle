import { useAppApi } from '@kirocrew/app-sdk'
import { Card, PageHeader, StatCard, Badge } from '@kirocrew/app-sdk/ui'
import { useState, useEffect } from 'react'

interface TarotCard {
  position: string
  name: string
  emoji: string
  file: string
  interpretation: string
  guidance: string
}

interface Reading {
  id: string
  date: string
  cards: TarotCard[]
  spread_message: string
}

export default function RepoTarotDashboard() {
  const api = useAppApi()
  const [readings, setReadings] = useState<Reading[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get('/api/apps/repo-tarot/readings')
      .then((data: Reading[]) => setReadings(data))
      .catch(() => setReadings([]))
      .finally(() => setLoading(false))
  }, [])

  const latestReading = readings[0]
  const totalReadings = readings.length
  const cardsDrawn = totalReadings * 3

  const cardEmojis: Record<string, string> = {
    'The Tower': '⚡',
    'The Fool': '🃏',
    'Strength': '💪',
    'Death': '💀',
    'The Hermit': '🏔️',
    'The Lovers': '👥',
    'Wheel of Fortune': '🎡',
    'The Magician': '✨',
    'The Star': '⭐',
    'Temperance': '⚖️',
    'The High Priestess': '🌙',
    'The Emperor': '👑',
    'The Chariot': '🏎️',
    'Justice': '⚔️',
    'The Moon': '🌑',
    'The Sun': '☀️',
    'The World': '🌍',
    'Judgement': '📯',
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
          <StatCard label="Cards Drawn" value={String(cardsDrawn)} />
          <StatCard
            label="Latest Reading"
            value={latestReading ? latestReading.date : 'None yet'}
            accent
          />
          <StatCard label="Next Reading" value="Mon 9:00 AM" />
        </div>

        {/* Latest Reading */}
        {loading && (
          <div className="text-center py-12 text-gray-400">
            <p className="text-2xl mb-2">🔮</p>
            <p>Consulting the cards...</p>
          </div>
        )}

        {!loading && !latestReading && (
          <div className="text-center py-12 text-gray-400">
            <p className="text-4xl mb-4">🃏</p>
            <p className="text-lg mb-2">No readings yet</p>
            <p className="text-sm">
              Ask the tarot reader to perform a reading, or wait for the daily
              cron at 9 AM.
            </p>
            <p className="text-sm mt-2 text-gray-500">
              Try: "Read my tarot" or "Perform a repository tarot reading"
            </p>
          </div>
        )}

        {!loading && latestReading && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">
              Latest Reading — {latestReading.date}
            </h2>

            <div className="grid gap-4 grid-cols-3">
              {latestReading.cards.map((card) => (
                <Card key={card.position}>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline">{card.position}</Badge>
                    </div>
                    <p className="text-2xl mb-1">
                      {cardEmojis[card.name] || '🔮'}
                    </p>
                    <h3 className="text-lg font-bold text-gray-100">
                      {card.name}
                    </h3>
                    <p className="text-sm text-gray-400 mb-3 font-mono">
                      {card.file}
                    </p>
                    <p className="text-sm text-gray-300 mb-3">
                      {card.interpretation}
                    </p>
                    <div className="border-t border-gray-700 pt-2">
                      <p className="text-xs text-indigo-300">
                        → {card.guidance}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {latestReading.spread_message && (
              <div className="mt-4 p-4 bg-gray-800 rounded-lg border border-gray-700">
                <p className="text-sm text-gray-300 italic">
                  ━━━ THE SPREAD SPEAKS ━━━
                </p>
                <p className="text-sm text-gray-200 mt-1">
                  {latestReading.spread_message}
                </p>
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
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
