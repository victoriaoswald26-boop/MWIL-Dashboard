import { useState, useEffect } from 'react'
import Papa from 'papaparse'
import portfolios from '../config/portfolios.js'
import { getMockPortfolioData } from '../config/mockData.js'

// Parse CSV data and clean up Google Sheets quirks (blank rows, trailing commas)
const parseCSV = (csvText) => {
  const parsed = Papa.parse(csvText, {
    header: true,
    dynamicTyping: false,
    skipEmptyLines: true,
  })

  if (parsed.errors.length > 0) {
    console.warn('CSV parsing errors:', parsed.errors)
  }

  // Filter out rows where all values are empty (Google Sheets exports blank rows)
  const cleaned = parsed.data.filter(row => {
    return Object.values(row).some(val => val && val.trim() !== '')
  })

  return cleaned
}

// Fetch a single CSV and parse it
const fetchAndParseCSV = async (url, tabName) => {
  if (!url || url.trim() === '') {
    // Use mock data for development
    const mockData = getMockPortfolioData()
    const mockMap = {
      'Roster': mockData.roster,
      'Tasks': mockData.tasks,
      'Events & Projects': mockData.events,
      'Budget': mockData.budget,
      'Meeting Notes': mockData.meetingNotes,
    }
    return {
      data: mockMap[tabName] || [],
      error: null,
    }
  }

  try {
    const urlWithCache = url.includes('?') ? `${url}&t=${Date.now()}` : `${url}?t=${Date.now()}`
    const response = await fetch(urlWithCache)
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }
    const csvText = await response.text()
    const data = parseCSV(csvText)
    return { data, error: null }
  } catch (error) {
    return {
      data: [],
      error: `Failed to fetch ${tabName}: ${error.message}`,
    }
  }
}

// Fetch all data for a single portfolio
const fetchPortfolioData = async (portfolio) => {
  const { roster, tasks, events, budget, meetingNotes } = portfolio.csvUrls

  const [rosterResult, tasksResult, eventsResult, budgetResult, notesResult] =
    await Promise.all([
      fetchAndParseCSV(roster, 'Roster'),
      fetchAndParseCSV(tasks, 'Tasks'),
      fetchAndParseCSV(events, 'Events & Projects'),
      fetchAndParseCSV(budget, 'Budget'),
      fetchAndParseCSV(meetingNotes, 'Meeting Notes'),
    ])

  return {
    id: portfolio.id,
    name: portfolio.name,
    color: portfolio.color,
    data: {
      roster: rosterResult.data,
      tasks: tasksResult.data,
      events: eventsResult.data,
      budget: budgetResult.data,
      meetingNotes: notesResult.data,
    },
    errors: {
      roster: rosterResult.error,
      tasks: tasksResult.error,
      events: eventsResult.error,
      budget: budgetResult.error,
      meetingNotes: notesResult.error,
    },
  }
}

export const usePortfolioData = () => {
  const [state, setState] = useState({
    loading: true,
    error: null,
    data: [],
    lastUpdated: null,
  })

  const fetchData = async () => {
    setState(prev => ({ ...prev, loading: true, error: null }))

    try {
      // Fetch all portfolios in parallel
      const results = await Promise.all(
        portfolios.map(portfolio => fetchPortfolioData(portfolio))
      )

      setState({
        loading: false,
        error: null,
        data: results,
        lastUpdated: new Date(),
      })
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: `Failed to fetch portfolio data: ${error.message}`,
      }))
    }
  }

  // Fetch on mount
  useEffect(() => {
    fetchData()
  }, [])

  return {
    ...state,
    refetch: fetchData,
  }
}
