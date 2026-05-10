// Mock data for development - used when CSV URLs are empty
// Replace with real data once Google Sheets are published

export const mockRoster = [
  { Name: 'Victoria Oswald', Role: 'Portfolio Lead', Email: 'victoria@mcgill.ca', 'Slack handle': '@victoria' },
  { Name: 'Sarah Chen', Role: 'Co-Lead', Email: 'sarah@mcgill.ca', 'Slack handle': '@sarah' },
  { Name: 'Emma Thompson', Role: 'Member', Email: 'emma@mcgill.ca', 'Slack handle': '@emma' },
  { Name: 'Mia Rodriguez', Role: 'Member', Email: 'mia@mcgill.ca', 'Slack handle': '@mia' },
]

export const mockTasks = [
  { 'Task name': 'Prepare Q3 budget report', Owner: 'Victoria', 'Due date': '2026-06-15', Status: 'In Progress' },
  { 'Task name': 'Update portfolio strategy', Owner: 'Sarah', 'Due date': '2026-06-20', Status: 'Not Started' },
  { 'Task name': 'Send member survey', Owner: 'Emma', 'Due date': '2026-06-10', Status: 'Done' },
  { 'Task name': 'Schedule fall meetings', Owner: 'Mia', 'Due date': '2026-07-01', Status: 'Not Started' },
  { 'Task name': 'Review membership', Owner: 'Victoria', 'Due date': '2026-06-25', Status: 'In Progress' },
]

export const mockEvents = [
  { 'Event Name': 'Summer Leadership Retreat', Date: '2026-07-15', Location: 'TBD', Time: 'TBD', 'Required Attendance': 'All Portfolios', 'Registration required (Y/N)': 'N', 'Registration Link': '', Progress: 'Planning', Notes: 'Venue booking in progress' },
  { 'Event Name': 'Coffee Chat Series', Date: '2026-08-05', Location: 'TBD', Time: 'TBD', 'Required Attendance': 'All Portfolios', 'Registration required (Y/N)': 'N', 'Registration Link': '', Progress: 'Planning', Notes: 'Alumni speakers lined up' },
  { 'Event Name': 'Mentorship Kickoff', Date: '2026-08-20', Location: 'TBD', Time: 'TBD', 'Required Attendance': 'Mentorship', 'Registration required (Y/N)': 'N', 'Registration Link': '', Progress: 'Planning', Notes: 'Setting up mentor-mentee pairs' },
  { 'Event Name': 'Fall Welcome Mixer', Date: '2026-09-10', Location: 'TBD', Time: 'TBD', 'Required Attendance': 'All Portfolios', 'Registration required (Y/N)': 'N', 'Registration Link': '', Progress: 'Planning', Notes: 'Date pending venue confirmation' },
  { 'Event Name': 'Professional Development Workshop', Date: '2026-09-20', Location: 'TBD', Time: 'TBD', 'Required Attendance': 'Professional Development', 'Registration required (Y/N)': 'N', 'Registration Link': '', Progress: 'Planning', Notes: 'Seeking industry panelists' },
  { 'Event Name': 'Law Panel Discussion', Date: '2026-09-25', Location: 'TBD', Time: 'TBD', 'Required Attendance': 'All Portfolios', 'Registration required (Y/N)': 'N', 'Registration Link': '', Progress: 'Planning', Notes: 'Guest speakers from top firms' },
]

export const mockBudget = [
  { Item: 'Event catering', 'Allocated ($)': '500', 'Spent ($)': '0', 'Remaining ($)': '500' },
  { Item: 'Marketing materials', 'Allocated ($)': '300', 'Spent ($)': '150', 'Remaining ($)': '150' },
  { Item: 'Supplies', 'Allocated ($)': '200', 'Spent ($)': '75', 'Remaining ($)': '125' },
  { Item: 'Speaker honorariums', 'Allocated ($)': '800', 'Spent ($)': '0', 'Remaining ($)': '800' },
]

export const mockMeetingNotes = [
  { Date: '2026-06-01', Attendees: 'Victoria, Sarah, Emma', Decisions: 'Approved fall event dates', 'Action items': 'Confirm venues by June 15' },
  { Date: '2026-05-25', Attendees: 'Victoria, Sarah, Mia', Decisions: 'New mentorship program structure', 'Action items': 'Draft program guidelines' },
]

export const getMockPortfolioData = () => {
  return {
    roster: mockRoster,
    tasks: mockTasks,
    events: mockEvents,
    budget: mockBudget,
    meetingNotes: mockMeetingNotes,
  }
}
