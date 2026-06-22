import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import GradeSelectPage from './pages/GradeSelectPage'
import TopicSelectPage from './pages/TopicSelectPage'
import LevelSelectPage from './pages/LevelSelectPage'
import PlayLevelPlaceholderPage from './pages/PlayLevelPlaceholderPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/grades" replace />} />
        <Route path="/grades" element={<GradeSelectPage />} />
        <Route path="/grades/:gradeId" element={<TopicSelectPage />} />
        <Route path="/grades/:gradeId/:topicId" element={<LevelSelectPage />} />
        <Route path="/play/:levelId" element={<PlayLevelPlaceholderPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
