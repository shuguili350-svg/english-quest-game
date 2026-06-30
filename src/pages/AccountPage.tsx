import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { isSupabaseConfigured } from '../cloud/supabaseClient'
import { getCurrentEmail, pullProgress, pushProgress, sendSignInLink, signOut } from '../cloud/sync'
import { useProgressStore } from '../store/progressStore'
import { useReviewStore } from '../store/reviewStore'
import { useStreakStore } from '../store/streakStore'

export default function AccountPage() {
  const [email, setEmail] = useState('')
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null)
  const [status, setStatus] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const results = useProgressStore((s) => s.results)
  const reviewItems = useReviewStore((s) => s.items)
  const streak = useStreakStore((s) => ({
    lastActiveDate: s.lastActiveDate,
    currentStreak: s.currentStreak,
    longestStreak: s.longestStreak,
  }))

  useEffect(() => {
    if (!isSupabaseConfigured) return
    getCurrentEmail().then(setSignedInEmail).catch(() => setSignedInEmail(null))
  }, [])

  async function handleSendLink() {
    setBusy(true)
    setStatus(null)
    try {
      await sendSignInLink(email)
      setStatus('登录链接已发送，请检查邮箱并点击链接完成登录')
    } catch (err) {
      setStatus(`发送失败：${(err as Error).message}`)
    } finally {
      setBusy(false)
    }
  }

  async function handlePush() {
    setBusy(true)
    setStatus(null)
    try {
      await pushProgress({ results, reviewItems, streak })
      setStatus('已同步到云端 ✅')
    } catch (err) {
      setStatus(`同步失败：${(err as Error).message}`)
    } finally {
      setBusy(false)
    }
  }

  async function handlePull() {
    setBusy(true)
    setStatus(null)
    try {
      const cloud = await pullProgress()
      if (!cloud) {
        setStatus('云端还没有数据，先点击"同步到云端"试试')
        return
      }
      useProgressStore.setState({ results: cloud.results })
      useReviewStore.setState({ items: cloud.reviewItems })
      useStreakStore.setState(cloud.streak)
      setStatus('已从云端恢复进度 ✅')
    } catch (err) {
      setStatus(`恢复失败：${(err as Error).message}`)
    } finally {
      setBusy(false)
    }
  }

  async function handleSignOut() {
    await signOut()
    setSignedInEmail(null)
    setStatus(null)
  }

  return (
    <div className="mx-auto max-w-md px-6 py-8">
      <Link to="/" className="text-sm text-quest-secondary">
        ← 返回首页
      </Link>
      <h1 className="mt-3 text-2xl font-bold text-quest-text">☁️ 云同步</h1>

      {!isSupabaseConfigured ? (
        <div className="mt-4 rounded-xl bg-white p-4 text-sm text-quest-text/70 shadow">
          <p>云同步尚未配置。这是可选功能，不影响本地游戏数据（已保存在本设备）。</p>
          <p className="mt-2">
            如需启用，请参考 <code className="rounded bg-quest-accent/10 px-1">README.md</code> 中的
            “云同步设置” 一节，创建一个免费的 Supabase 项目并填写 <code className="rounded bg-quest-accent/10 px-1">.env</code>。
          </p>
        </div>
      ) : signedInEmail ? (
        <div className="mt-4 space-y-3">
          <p className="text-sm text-quest-text/70">已登录：{signedInEmail}</p>
          <button
            onClick={handlePush}
            disabled={busy}
            className="w-full rounded-xl bg-quest-primary px-4 py-3 font-semibold text-white shadow disabled:opacity-50"
          >
            ⬆️ 同步到云端
          </button>
          <button
            onClick={handlePull}
            disabled={busy}
            className="w-full rounded-xl bg-quest-secondary px-4 py-3 font-semibold text-white shadow disabled:opacity-50"
          >
            ⬇️ 从云端恢复
          </button>
          <button onClick={handleSignOut} className="w-full text-sm text-quest-text/50 underline">
            退出登录
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <p className="text-sm text-quest-text/70">输入邮箱获取登录链接，登录后即可跨设备同步进度。</p>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-quest-accent/30 px-4 py-3"
          />
          <button
            onClick={handleSendLink}
            disabled={busy || !email}
            className="w-full rounded-xl bg-quest-primary px-4 py-3 font-semibold text-white shadow disabled:opacity-50"
          >
            发送登录链接
          </button>
        </div>
      )}

      {status && <p className="mt-4 text-sm text-quest-text/70">{status}</p>}
    </div>
  )
}
