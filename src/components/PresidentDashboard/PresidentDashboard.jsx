import { useNavigate } from 'react-router-dom'
import { usePortfolioData } from '../../hooks/usePortfolioData'

export default function PresidentDashboard() {
  const navigate = useNavigate()
  const { loading, error, data } = usePortfolioData()

  // Check if user is authenticated - if not, redirect to login
  const isAuthenticated = sessionStorage.getItem('mwil-president-authenticated')

  if (!isAuthenticated) {
    navigate('/president/login')
    return null
  }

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

  const handleLogout = () => {
    sessionStorage.removeItem('mwil-president-authenticated')
    navigate('/president/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="py-6" style={{ backgroundColor: '#550000' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white font-outfit">MWIL Dashboard</h1>
            <p className="text-white mt-1">President View</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg text-sm font-medium"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4 font-outfit">
            President Dashboard
          </h2>
          <p className="text-gray-600">
            Full portfolio overview with health flags, budgets, and overdue tasks
          </p>
        </div>

        {/* Portfolio grid with extended data */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map(portfolio => {
            const overdueTasks = portfolio.data.tasks.filter(
              task => task.Status === 'Overdue'
            )

            return (
              <div
                key={portfolio.id}
                className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-400"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-semibold text-gray-900">{portfolio.name}</h3>
                  <span className="text-2xl">⚠️</span>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <p>Team: {portfolio.data.roster.length} members</p>
                  <p>Active tasks: {portfolio.data.tasks.length}</p>
                  <p>Overdue: {overdueTasks.length}</p>
                  <p>Budget items: {portfolio.data.budget.length}</p>
                </div>

                {portfolio.errors && Object.values(portfolio.errors).some(e => e) && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-red-600 text-xs font-semibold">Errors:</p>
                    {Object.entries(portfolio.errors).map(([key, error]) =>
                      error ? <p key={key} className="text-red-500 text-xs">{error}</p> : null
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}
