import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePortfolioData } from '../../hooks/usePortfolioData'

export default function Home() {
  const { loading, error, data, refetch } = usePortfolioData()
  const [activeTab, setActiveTab] = useState('portfolios')

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading MWIL data...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <h2 className="text-red-800 font-semibold mb-2">Error Loading Data</h2>
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      </div>
    )
  }

  // Collect all events across portfolios, deduplicate by name + date
  const seenEvents = new Set()
  const allEvents = data
    .flatMap(portfolio =>
      portfolio.data.events.map(event => ({
        ...event,
        portfolio: portfolio.name,
      }))
    )
    .filter(event => {
      const eventName = event['Event Name'] || event['Event name']
      const key = `${eventName}|${event.Date}`
      if (seenEvents.has(key)) return false
      seenEvents.add(key)
      return true
    })
    .sort((a, b) => new Date(a.Date) - new Date(b.Date))

  // Group events by month
  const groupedEvents = allEvents.reduce((acc, event) => {
    const date = new Date(event.Date)
    const month = date.toLocaleDateString('en-US', { month: 'long' })
    if (!acc[month]) acc[month] = []
    acc[month].push(event)
    return acc
  }, {})

  const formatDate = (dateStr) => {
    if (!dateStr) return 'TBD'
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="py-12" style={{ backgroundColor: '#550000' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-white font-outfit">MWIL</h1>
          <p className="text-white mt-3 text-lg">McGill Women in Leadership</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tabs */}
        <div className="flex gap-4 mb-10 border-b border-gray-300">
          <button
            onClick={() => setActiveTab('portfolios')}
            className={`pb-3 px-4 font-medium text-lg transition-colors ${
              activeTab === 'portfolios'
                ? 'text-gray-900 border-b-2 border-gray-900'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Portfolios
          </button>
          <button
            onClick={() => setActiveTab('events')}
            className={`pb-3 px-4 font-medium text-lg transition-colors ${
              activeTab === 'events'
                ? 'text-gray-900 border-b-2 border-gray-900'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            All Events
          </button>
        </div>

        {/* Portfolios Tab */}
        {activeTab === 'portfolios' && (
          <>
            <h2 className="text-3xl font-bold text-gray-900 mb-10 font-outfit">
              Our Portfolios
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map(portfolio => (
            <Link
              key={portfolio.id}
              to={`/portfolio/${portfolio.id}`}
              className="bg-white rounded-lg shadow hover:shadow-xl transition-shadow cursor-pointer"
            >
              <div className="p-8">
                <div
                  className="w-12 h-12 rounded-lg mb-4"
                  style={{ backgroundColor: '#550000', opacity: 0.1 }}
                ></div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {portfolio.name}
                </h3>

                <div className="space-y-2 mb-6">
                  <p className="text-sm text-gray-600">
                    👥 {portfolio.data.roster.length} members
                  </p>
                  <p className="text-sm text-gray-600">
                    📅 {portfolio.data.events.length} events
                  </p>
                  <p className="text-sm text-gray-600">
                    ✓ {portfolio.data.tasks.filter(t => t.Status === 'Done').length} completed tasks
                  </p>
                </div>

                <button className="text-sm font-semibold text-white rounded px-4 py-2" style={{ backgroundColor: '#550000' }}>
                  View Portfolio
                </button>
              </div>
            </Link>
          ))}
            </div>
          </>
        )}

        {/* All Events Tab */}
        {activeTab === 'events' && (
          <>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 font-outfit">
                All Events
              </h2>
              <button
                onClick={refetch}
                className="px-3 py-1 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded transition-colors"
              >
                Refresh
              </button>
            </div>

            {allEvents.length === 0 ? (
              <div className="bg-white rounded-lg p-12 text-center text-gray-600">
                No events scheduled yet
              </div>
            ) : (
              <div className="space-y-8">
                {Object.entries(groupedEvents).map(([month, monthEvents]) => (
                  <div key={month}>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-300">
                      {month}
                    </h3>
                    <div className="space-y-3">
                      {monthEvents.map((event, idx) => (
                        <div
                          key={idx}
                          className="bg-white rounded-lg p-5 border-l-4"
                          style={{
                            borderLeftColor:
                              event['Required Attendance'] === 'All Portfolios'
                                ? '#550000'
                                : '#999',
                          }}
                        >
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="flex items-center gap-4 mb-2">
                                <div className="text-center">
                                  <span className="text-3xl font-bold text-gray-900">
                                    {formatDate(event.Date).split(' ')[1]}
                                  </span>
                                  <p className="text-xs text-gray-500 mt-1">
                                    {formatDate(event.Date).split(' ')[0]}
                                  </p>
                                </div>
                                <div className="flex-1">
                                  <h4 className="font-semibold text-gray-900 text-lg">
                                    {event['Event Name'] || event['Event name']}
                                  </h4>
                                  {event.Time && (
                                    <p className="text-sm text-gray-600">
                                      🕐 {event.Time}
                                    </p>
                                  )}
                                  {event.Location && (
                                    <p className="text-sm text-gray-600">
                                      📍 {event.Location}
                                    </p>
                                  )}
                                  {event.Notes && (
                                    <p className="text-xs text-gray-500 mt-2">
                                      {event.Notes}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <span
                                className={`inline-block px-3 py-1 rounded text-xs font-semibold ${
                                  event['Required Attendance'] === 'All Portfolios'
                                    ? 'bg-red-100 text-red-800'
                                    : 'bg-gray-100 text-gray-700'
                                }`}
                              >
                                {event['Required Attendance'] === 'All Portfolios'
                                  ? '🔴 Everyone'
                                  : `📌 ${event['Required Attendance']}`}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}
