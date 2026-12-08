'use client'

import { Children, useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

/** Hiện trước `step` bài, nút "Xem thêm bài viết" mở thêm từng đợt (danh sách tin tức). */
export function NewsMore({ children, step = 6 }: { children: ReactNode; step?: number }) {
  const items = Children.toArray(children)
  const [shown, setShown] = useState(step)
  return <>
    <div className="news-grid">{items.slice(0, shown)}</div>
    {shown < items.length
      ? <div className="news-more"><button type="button" className="btn btn-outline-blue" onClick={() => setShown(value => value + step)}>
        Xem thêm bài viết <ChevronDown aria-hidden="true" size={18} />
      </button></div>
      : null}
  </>
}
