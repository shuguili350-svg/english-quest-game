import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { selectReviewList, useReviewStore } from '../store/reviewStore'

export default function ReviewPage() {
  const items = useReviewStore((s) => s.items)
  const markMastered = useReviewStore((s) => s.markMastered)
  const clearAll = useReviewStore((s) => s.clearAll)
  const list = useMemo(() => selectReviewList(items), [items])
  const [flipped, setFlipped] = useState<Record<string, boolean>>({})

  function toggle(id: string) {
    setFlipped((f) => ({ ...f, [id]: !f[id] }))
  }

  return (
    <div className="mx-auto max-w-md px-6 py-8">
      <Link to="/grades" className="text-sm text-quest-secondary">
        ← 返回年级选择
      </Link>

      <div className="mt-3 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-quest-text">📒 错题复习清单</h1>
        {list.length > 0 && (
          <button
            type="button"
            onClick={clearAll}
            className="text-xs text-quest-text/50 underline"
          >
            清空
          </button>
        )}
      </div>

      {list.length === 0 ? (
        <p className="mt-10 text-center text-quest-text/60">
          太棒了！目前没有错题 🎉
          <br />
          继续闯关，遇到的难词会自动收集到这里。
        </p>
      ) : (
        <>
          <p className="mt-1 text-sm text-quest-text/60">
            共 {list.length} 个待复习项 · 点击卡片查看答案
          </p>
          <ul className="mt-4 flex flex-col gap-3">
            {list.map((item) => {
              const isFlipped = flipped[item.id]
              return (
                <li
                  key={item.id}
                  className="rounded-xl border border-quest-accent/40 bg-white p-4 shadow"
                >
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    className="flex w-full items-center justify-between text-left"
                  >
                    <span className="text-lg font-semibold text-quest-text">
                      {isFlipped ? item.back : item.front}
                    </span>
                    <span className="ml-3 shrink-0 rounded-full bg-red-100 px-2 py-0.5 text-xs text-red-600">
                      错 {item.count} 次
                    </span>
                  </button>
                  {isFlipped && (
                    <button
                      type="button"
                      onClick={() => markMastered(item.id)}
                      className="mt-3 rounded-lg bg-quest-primary px-3 py-1.5 text-sm font-semibold text-white"
                    >
                      ✓ 已掌握
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
        </>
      )}
    </div>
  )
}
