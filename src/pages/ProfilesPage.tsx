import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AVATARS, useProfileStore } from '../store/profileStore'
import { useProgressStore } from '../store/progressStore'

export default function ProfilesPage() {
  const navigate = useNavigate()
  const profiles = useProfileStore((s) => s.profiles)
  const activeProfileId = useProfileStore((s) => s.activeProfileId)
  const addProfile = useProfileStore((s) => s.addProfile)
  const removeProfile = useProfileStore((s) => s.removeProfile)
  const renameProfile = useProfileStore((s) => s.renameProfile)
  const setActiveProfile = useProfileStore((s) => s.setActiveProfile)
  const progressByProfile = useProgressStore((s) => s.byProfile)

  const [showAdd, setShowAdd] = useState(profiles.length === 0)
  const [name, setName] = useState('')
  const [avatar, setAvatar] = useState(AVATARS[0])
  const [grade, setGrade] = useState(1)
  const [renamingId, setRenamingId] = useState<string | null>(null)
  const [renameValue, setRenameValue] = useState('')

  function handleAdd() {
    const trimmed = name.trim()
    if (!trimmed) return
    addProfile(trimmed, avatar, grade)
    setName('')
    setAvatar(AVATARS[0])
    setGrade(1)
    setShowAdd(false)
    navigate('/')
  }

  function handleSwitch(id: string) {
    setActiveProfile(id)
    navigate('/')
  }

  function handleRemove(id: string, label: string) {
    if (window.confirm(`确定要删除「${label}」的学习记录吗？此操作不可恢复。`)) {
      removeProfile(id)
    }
  }

  function startRename(id: string, current: string) {
    setRenamingId(id)
    setRenameValue(current)
  }

  function confirmRename() {
    if (renamingId && renameValue.trim()) {
      renameProfile(renamingId, renameValue.trim())
    }
    setRenamingId(null)
  }

  return (
    <div className="mx-auto max-w-md px-6 py-8">
      {profiles.length > 0 && (
        <Link to="/" className="text-sm text-quest-secondary">
          ← 返回首页
        </Link>
      )}
      <h1 className="mt-3 text-2xl font-bold text-quest-text">👨‍👩‍👧‍👦 学习者管理</h1>
      <p className="mt-1 text-sm text-quest-text/60">
        每个小朋友一个独立档案，进度、错题、连续学习天数都分开记录。
      </p>

      <div className="mt-5 flex flex-col gap-3">
        {profiles.map((p) => {
          const passed = Object.values(progressByProfile[p.id] ?? {}).filter((r) => r.passed).length
          const isActive = p.id === activeProfileId
          const isRenaming = renamingId === p.id
          return (
            <div
              key={p.id}
              className={`rounded-xl border p-4 shadow ${
                isActive ? 'border-quest-primary bg-white' : 'border-quest-accent/30 bg-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{p.avatar}</span>
                <div className="flex-1">
                  {isRenaming ? (
                    <input
                      autoFocus
                      value={renameValue}
                      onChange={(e) => setRenameValue(e.target.value)}
                      onBlur={confirmRename}
                      onKeyDown={(e) => e.key === 'Enter' && confirmRename()}
                      className="w-full rounded border border-quest-accent/40 px-2 py-1 text-sm"
                    />
                  ) : (
                    <p className="font-semibold text-quest-text">
                      {p.name} {isActive && <span className="text-xs text-quest-primary">（当前）</span>}
                    </p>
                  )}
                  <p className="text-xs text-quest-text/50">
                    {p.grade} 年级 · 已通关 {passed} 关
                  </p>
                </div>
              </div>
              <div className="mt-3 flex gap-2 text-xs">
                {!isActive && (
                  <button
                    onClick={() => handleSwitch(p.id)}
                    className="rounded-lg bg-quest-primary px-3 py-1.5 font-semibold text-white"
                  >
                    切换到 TA
                  </button>
                )}
                <button
                  onClick={() => startRename(p.id, p.name)}
                  className="rounded-lg bg-quest-accent/20 px-3 py-1.5 text-quest-text"
                >
                  改名
                </button>
                <button
                  onClick={() => handleRemove(p.id, p.name)}
                  className="rounded-lg bg-red-50 px-3 py-1.5 text-red-500"
                >
                  删除
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {showAdd ? (
        <div className="mt-5 rounded-xl border border-quest-accent/40 bg-white p-4 shadow">
          <h2 className="font-semibold text-quest-text">添加学习者</h2>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="小朋友的名字"
            className="mt-3 w-full rounded-xl border border-quest-accent/30 px-4 py-2"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {AVATARS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAvatar(a)}
                className={`flex h-10 w-10 items-center justify-center rounded-full text-xl ${
                  avatar === a ? 'bg-quest-primary/20 ring-2 ring-quest-primary' : 'bg-gray-100'
                }`}
              >
                {a}
              </button>
            ))}
          </div>
          <div className="mt-3">
            <label className="text-xs text-quest-text/60">年级</label>
            <select
              value={grade}
              onChange={(e) => setGrade(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-quest-accent/30 px-4 py-2"
            >
              {[1, 2, 3, 4, 5].map((g) => (
                <option key={g} value={g}>
                  {g} 年级
                </option>
              ))}
            </select>
          </div>
          <div className="mt-4 flex gap-2">
            <button
              onClick={handleAdd}
              disabled={!name.trim()}
              className="flex-1 rounded-xl bg-quest-primary px-4 py-2.5 font-semibold text-white shadow disabled:opacity-50"
            >
              创建档案
            </button>
            {profiles.length > 0 && (
              <button
                onClick={() => setShowAdd(false)}
                className="rounded-xl bg-gray-100 px-4 py-2.5 text-quest-text"
              >
                取消
              </button>
            )}
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowAdd(true)}
          className="mt-5 w-full rounded-xl border-2 border-dashed border-quest-accent/40 px-4 py-3 text-quest-secondary"
        >
          + 添加另一个学习者
        </button>
      )}
    </div>
  )
}
