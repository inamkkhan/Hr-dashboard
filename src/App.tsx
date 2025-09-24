import React, { useEffect, useState } from 'react'
import ProfileCard from './components/ProfileCard'
import AttendanceTable from './components/AttendanceTable'
import PerformanceSummary from './components/PerformanceSummary'
import SimpleBarChart from './components/SimpleBarChart'
import ThemeToggle from './components/ThemeToggle'
import Loader from './components/Loader'
import profileJson from './data/mock/employeeProfile.json'
import attendanceJson from './data/mock/attendance.json'
import reviewsJson from './data/mock/performanceReviews.json'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState<any>(null)
  const [attendance, setAttendance] = useState<any[]>([])
  const [reviews, setReviews] = useState<any[]>([])
  const [query, setQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'present' | 'absent'>('all')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [loadError, setLoadError] = useState<string | null>(null)

  useEffect(() => {
    try {
      const a = Array.isArray(attendanceJson) ? attendanceJson : []
      const r = Array.isArray(reviewsJson) ? reviewsJson : []
      const p = profileJson ?? null

      setProfile(p)
      setAttendance(a)
      setReviews(r)
      setLoading(false)
    } catch (err: any) {
      console.error('[App] error loading imported JSONs', err)
      setLoadError('Failed to load mock data from src/data/mock. Check file content and names.')
      setLoading(false)
    }
  }, [])

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light')

  const safeAttendance = Array.isArray(attendance) ? attendance.filter(Boolean) : []

  const filtered = safeAttendance.filter((row: any) => {
    if (query && !(row?.date?.toString() ?? '').includes(query)) return false
    if (filterStatus === 'present') return !!row?.in
    if (filterStatus === 'absent') return !row?.in
    return true
  })

  return (
    <div className={`app ${theme}`}>
      <header className="header">
        <h2>Employee Dashboard</h2>
        <small>SaaS HR - Prototype</small>
      </header>

      <main className="container">
        {loadError && <div style={{ color: 'red', marginBottom: 12 }}>{loadError}</div>}
        {loading ? <Loader /> : (
          <div className="grid">
            <aside className="left-col">
              <ProfileCard profile={profile} onUpdate={setProfile} />
              <PerformanceSummary reviews={reviews} />
            </aside>

            <section className="main-col">
              <div className="controls">
                <div>
                  <input placeholder="Search by date (YYYY-MM-DD)" value={query} onChange={e => setQuery(e.target.value)} />
                  <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as any)}>
                    <option value="all">All</option>
                    <option value="present">Present</option>
                    <option value="absent">Absent</option>
                  </select>
                </div>
                <ThemeToggle theme={theme} toggle={toggleTheme} />
              </div>

              <AttendanceTable rows={filtered} />
              <h3>Attendance: Present vs Absent</h3>
              <SimpleBarChart rows={safeAttendance} />
            </section>
          </div>
        )}
      </main>
    </div>
  )
}
