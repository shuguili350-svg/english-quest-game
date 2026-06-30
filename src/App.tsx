import { BrowserRouter, Routes, Route } from 'react-router-dom'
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

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/grades" element={<GradeSelectPage />} />
        <Route path="/grades/:gradeId" element={<TopicSelectPage />} />
        <Route path="/grades/:gradeId/:topicId" element={<LevelSelectPage />} />
        <Route path="/play/:levelId" element={<PlayLevelPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/review" element={<ReviewPage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="/account" element={<AccountPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
