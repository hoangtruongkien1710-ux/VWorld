'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Giữ từ ghép tiếng Việt luôn trên cùng một dòng (chủ dự án yêu cầu 08/12/2026), ví dụ không để
 * "Đào / tạo", "Sinh / viên", "sản / xuất". Thay dấu cách giữa các tiếng bằng dấu cách không ngắt
 * (U+00A0) trong chữ hiển thị, áp cho toàn site (tiêu đề, đoạn văn, nút, chú thích, FAQ, bài viết).
 * Nội dung nguồn giữ nguyên dễ đọc. Chạy sau khi trang hiện (không ảnh hưởng hydrate) và theo dõi
 * nội dung đổi (slide, bộ lọc, chuyển trang) để áp lại. Muốn thêm từ ghép thì thêm vào PHRASES.
 */
export const PHRASES = [
  'đào tạo', 'sinh viên', 'doanh nghiệp', 'sản xuất',
  'phát triển', 'kết nối', 'tốt nghiệp', 'thực hành', 'nhà trường', 'nhà máy', 'việc làm', 'tay nghề',
  'cao đẳng', 'hợp tác', 'tư vấn', 'học sinh', 'nhân lực', 'chương trình', 'hoạt động', 'giới thiệu',
  'liên hệ', 'kỹ sư', 'khai giảng', 'tuyển dụng', 'lao động', 'hướng nghiệp',
  // Tên công ty không tách dòng (chủ dự án yêu cầu 08/12/2026), cả dạng có gạch nối.
  'V World Group', 'V-World Group', 'V World', 'V-World',
  'pháp lý', 'giấy chứng nhận', 'đăng ký',
  'Hội đồng quản trị', 'Chủ tịch', 'Phó Chủ tịch', 'Tổng giám đốc', 'hồ sơ online',
  // Địa danh trong địa chỉ không tách dòng (chủ dự án yêu cầu 08/12/2026).
  'TP. Bắc Ninh', 'TP.Bắc Ninh', 'Bắc Ninh', 'Phường Tiên Du', 'Tiên Du', 'TDP. Duệ Bao', 'Duệ Bao', 'Hà Nội',
]
// Cụm dài đứng trước để khớp trọn "V World Group" thay vì chỉ "V World".
const sorted = [...PHRASES].sort((a, b) => b.length - a.length)
const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const regex = new RegExp(`(?<![\\p{L}])(?:${sorted.map(escape).join('|')})(?![\\p{L}])`, 'giu')
const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'OPTION', 'SELECT', 'NOSCRIPT'])

function fix(root: Node) {
  const nodes: Text[] = []
  if (root.nodeType === Node.TEXT_NODE) nodes.push(root as Text)
  else if (root.nodeType === Node.ELEMENT_NODE) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) nodes.push(walker.currentNode as Text)
  }
  for (const node of nodes) {
    const value = node.nodeValue ?? ''
    if ((!value.includes(' ') && !value.includes('-')) || (node.parentElement && SKIP.has(node.parentElement.tagName))) continue
    // Dấu cách → dấu cách không ngắt (U+00A0); sau gạch nối thêm U+2060 để không ngắt ở "V-".
    const next = value.replace(regex, match => match.replace(/ /g, ' ').replace(/-(?!⁠)/g, '-⁠'))
    if (next !== value) node.nodeValue = next
  }
}

export function KeepPhrases() {
  const pathname = usePathname()
  useEffect(() => {
    fix(document.body)
    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'characterData') fix(record.target)
        record.addedNodes.forEach(node => fix(node))
      }
    })
    observer.observe(document.body, { subtree: true, childList: true, characterData: true })
    return () => observer.disconnect()
  }, [pathname])
  return null
}
