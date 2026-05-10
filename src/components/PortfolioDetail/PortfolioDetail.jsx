import { useParams, Link } from 'react-router-dom'
import { usePortfolioData } from '../../hooks/usePortfolioData'

export default function PortfolioDetail() {
  const { id } = useParams()
  const { loading, error, data } = usePortfolioData()

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading portfolio data...</p>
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

  const portfolio = data.find(p => p.id === id)

  if (!portfolio) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Portfolio not found</p>
          <Link to="/" className="text-blue-600 hover:text-blue-700 font-medium">
            ← Back to portfolios
          </Link>
        </div>
      </div>
    )
  }

  // Get events for this portfolio
  const portfolioEvents = portfolio.data.events.sort(
    (a, b) => new Date(a.Date) - new Date(b.Date)
  )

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
      <header className="py-8" style={{ backgroundColor: '#550000' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="text-white hover:text-gray-200 text-sm mb-4 inline-block">
            ← Back to portfolios
          </Link>
          <h1 className="text-4xl font-bold text-white font-outfit">
            {portfolio.name}
          </h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Team Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 font-outfit">
            Team
          </h2>
          {portfolio.data.roster.length === 0 ? (
            <p className="text-gray-600">No team members listed</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {portfolio.data.roster.map((member, idx) => (
                <div key={idx} className="bg-white rounded-lg p-4">
                  <p className="font-semibold text-gray-900">{member.Name}</p>
                  {member.Role && (
                    <p className="text-sm text-gray-600">{member.Role}</p>
                  )}
                  {member.Email && (
                    <p className="text-xs text-gray-500 mt-2">{member.Email}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Events Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 font-outfit">
            Events
          </h2>
          {portfolioEvents.length === 0 ? (
            <p className="text-gray-600">No events scheduled</p>
          ) : (
            <div className="space-y-4">
              {portfolioEvents.map((event, idx) => (
                <div key={idx} className="bg-white rounded-lg p-6 border-l-4" style={{ borderLeftColor: '#550000' }}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">
                        {event['Event Name'] || event['Event name']}
                      </h3>
                      <p className="text-sm text-gray-600 mt-2">
                        📅 {formatDate(event.Date)}
                        {event.Time && ` • 🕐 ${event.Time}`}
                      </p>
                      {event.Location && (
                        <p className="text-sm text-gray-600">📍 {event.Location}</p>
                      )}
                      {event.Notes && (
                        <p className="text-sm text-gray-600 mt-2">{event.Notes}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Tasks Section */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 font-outfit">
            Active Tasks
          </h2>
          {portfolio.data.tasks.length === 0 ? (
            <p className="text-gray-600">No tasks</p>
          ) : (
            <div className="space-y-3">
              {portfolio.data.tasks
                .filter(t => t.Status !== 'Done')
                .map((task, idx) => (
                  <div key={idx} className="bg-white rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-900">
                          {task['Task name']}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          Owner: {task.Owner}
                        </p>
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded font-semibold ${
                          task.Status === 'In Progress'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {task.Status}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
