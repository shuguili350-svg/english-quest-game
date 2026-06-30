import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { isSupabaseConfigured } from '../cloud/supabaseClient'
import { getCurrentEmail, pullProgress, pushProgress, sendSignInLink, signOut, type SyncPayload } from '../cloud/sync'
import { useProgressStore } from '../store/progressStore'
import { useReviewStore } from '../store/reviewStore'
import { useStreakStore } from '../store/streakStore'
import { useProfileStore } from '../store/profileStore'

export default function AccountPage() {
  const [email, setEmail] = useState('')
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null)
  const [status, setStatus] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const profiles = useProfileStore((s) => s.profiles)
  const progressByProfile = useProgressStore((s) => s.byProfile)
  const reviewByProfile = useReviewStore((s) => s.byProfile)
  const streakByProfile = useStreakStore((s) => s.byProfile)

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
      const payload: SyncPayload = {
        profiles,
        byProfile: Object.fromEntries(
          profiles.map((p) => [
            p.id,
            {
              results: progressByProfile[p.id] ?? {},
              reviewItems: reviewByProfile[p.id] ?? {},
              streak: streakByProfile[p.id] ?? { lastActiveDate: null, currentStreak: 0, longestStreak: 0 },
            },
          ]),
        ),
      }
      await pushProgress(payload)
      setStatus(`已将 ${profiles.length} 位学习者的数据同步到云端 ✅`)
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
      useProfileStore.setState({
        profiles: cloud.profiles,
        activeProfileId: cloud.profiles[0]?.id ?? null,
      })
      useProgressStore.setState({
        byProfile: Object.fromEntries(
          Object.entries(cloud.byProfile).map(([id, data]) => [id, data.results]),
        ),
      })
      useReviewStore.setState({
        byProfile: Object.fromEntries(
          Object.entries(cloud.byProfile).map(([id, data]) => [id, data.reviewItems]),
        ),
      })
      useStreakStore.setState({
        byProfile: Object.fromEntries(
          Object.entries(cloud.byProfile).map(([id, data]) => [id, data.streak]),
        ),
      })
      setStatus(`已从云端恢复 ${cloud.profiles.length} 位学习者的进度 ✅`)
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
      <p className="mt-1 text-xs text-quest-text/50">
        同步会包含本设备上全部 {profiles.length} 位学习者的进度，可在其他设备登录同一账号后恢复。
      </p>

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
          <p className="text-sm text-quest-text/70">输入邮箱获取登录链接，登录后即可跨设备同步全部学习者的进度。</p>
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
