import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import GradeSelectPage from './pages/GradeSelectPage'
import TopicSelectPage from './pages/TopicSelectPage'
import LevelSelectPage from './pages/LevelSelectPage'
import PlayLevelPage from './pages/PlayLevelPage'
import ProgressPage from './pages/ProgressPage'
import ReviewPage from './pages/ReviewPage'
import StatsPage from './pages/StatsPage'
import ReportPage from './pages/ReportPage'
import AccountPage from './pages/AccountPage'
import ProfilesPage from './pages/ProfilesPage'
import { useProfileStore } from './store/profileStore'

/** Redirects to the profile picker when no learner profile is active yet. */
function RequireProfile({ children }: { children: React.ReactNode }) {
  const activeProfileId = useProfileStore((s) => s.activeProfileId)
  if (!activeProfileId) return <Navigate to="/profiles" replace />
  return children
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/profiles" element={<ProfilesPage />} />
        <Route
          path="/grades"
          element={
            <RequireProfile>
              <GradeSelectPage />
            </RequireProfile>
          }
        />
        <Route
          path="/grades/:gradeId"
          element={
            <RequireProfile>
              <TopicSelectPage />
            </RequireProfile>
          }
        />
        <Route
          path="/grades/:gradeId/:topicId"
          element={
            <RequireProfile>
              <LevelSelectPage />
            </RequireProfile>
          }
        />
        <Route
          path="/play/:levelId"
          element={
            <RequireProfile>
              <PlayLevelPage />
            </RequireProfile>
          }
        />
        <Route
          path="/progress"
          element={
            <RequireProfile>
              <ProgressPage />
            </RequireProfile>
          }
        />
        <Route
          path="/review"
          element={
            <RequireProfile>
              <ReviewPage />
            </RequireProfile>
          }
        />
        <Route
          path="/stats"
          element={
            <RequireProfile>
              <StatsPage />
            </RequireProfile>
          }
        />
        <Route
          path="/report"
          element={
            <RequireProfile>
              <ReportPage />
            </RequireProfile>
          }
        />
        <Route path="/account" element={<AccountPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
