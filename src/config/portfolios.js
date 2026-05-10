// NOTE: When adding or changing portfolios, update this file and the CSV URLs below.
// CSV URLs should be published Google Sheets CSV exports.
// Format: https://docs.google.com/spreadsheets/d/{SHEET_ID}/export?format=csv&gid={GID}

const portfolios = [
  {
    id: 'conference',
    name: 'Conference',
    color: 'blue',
    csvUrls: {
      roster: '', // REPLACE WITH PUBLISHED GOOGLE SHEETS CSV URL
      tasks: '',
      events: '',
      budget: '',
      meetingNotes: '',
    },
  },
  {
    id: 'internal',
    name: 'Internal',
    color: 'purple',
    csvUrls: {
      roster: '',
      tasks: '',
      events: '',
      budget: '',
      meetingNotes: '',
    },
  },
  {
    id: 'events',
    name: 'Events',
    color: 'teal',
    csvUrls: {
      roster: '',
      tasks: '',
      events: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRpooke1RUo2AxoW9xsM-NLgRC9lN6GCy7jZ-iO59wtIktssBPokvRoNxMVvnVU2zi91f0mCpShRiTn/pub?output=csv',
      budget: '',
      meetingNotes: '',
    },
  },
  {
    id: 'mentorship',
    name: 'Mentorship',
    color: 'indigo',
    csvUrls: {
      roster: '',
      tasks: '',
      events: '',
      budget: '',
      meetingNotes: '',
    },
  },
  {
    id: 'finance',
    name: 'Finance',
    color: 'green',
    csvUrls: {
      roster: '',
      tasks: '',
      events: '',
      budget: '',
      meetingNotes: '',
    },
  },
  {
    id: 'fundraising',
    name: 'Fundraising',
    color: 'pink',
    csvUrls: {
      roster: '',
      tasks: '',
      events: '',
      budget: '',
      meetingNotes: '',
    },
  },
  {
    id: 'outreach',
    name: 'Outreach',
    color: 'amber',
    csvUrls: {
      roster: '',
      tasks: '',
      events: '',
      budget: '',
      meetingNotes: '',
    },
  },
  {
    id: 'sponsorship',
    name: 'Sponsorship',
    color: 'rose',
    csvUrls: {
      roster: '',
      tasks: '',
      events: '',
      budget: '',
      meetingNotes: '',
    },
  },
  {
    id: 'marketing',
    name: 'Marketing',
    color: 'orange',
    csvUrls: {
      roster: '',
      tasks: '',
      events: '',
      budget: '',
      meetingNotes: '',
    },
  },
]

export default portfolios
