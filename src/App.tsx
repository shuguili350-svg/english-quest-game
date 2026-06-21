import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

function HomePlaceholder() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold text-quest-text">英语学习通关游戏</h1>
      <p className="text-quest-text/70">项目基础设施搭建完成，关卡地图将在 PR2 中实现</p>
      <Link to="/" className="text-quest-primary underline">
        返回首页
      </Link>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePlaceholder />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
