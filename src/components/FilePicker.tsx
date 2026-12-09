'use client'

import { useRef, useState, type ChangeEvent } from 'react'
import { FileText, FolderUp, Paperclip, X } from 'lucide-react'
import { fileExt, formatSize, hosoTypes, HOSO_ACCEPT, HOSO_MAX_FILE, HOSO_MAX_FILES, HOSO_MAX_TOTAL } from './registration'

/** Đường dẫn tương đối của tệp khi chọn cả thư mục (rỗng nếu chọn tệp lẻ). */
export const relPath = (file: File) => (file as File & { webkitRelativePath?: string }).webkitRelativePath || ''

/** Chọn tệp hoặc cả thư mục hồ sơ đính kèm (ảnh, PDF, Word) trong form đăng ký. Danh sách do form cha giữ (`files`). */
export function FilePicker({ files, onChange, error }: { files: File[]; onChange: (files: File[]) => void; error?: string }) {
  const input = useRef<HTMLInputElement>(null)
  const folder = useRef<HTMLInputElement>(null)
  const [skipped, setSkipped] = useState(0)
  const total = files.reduce((sum, file) => sum + file.size, 0)

  function pick(event: ChangeEvent<HTMLInputElement>) {
    const chosen = Array.from(event.target.files ?? [])
    event.target.value = ''
    // Chọn thư mục: bỏ tệp ẩn/không hỗ trợ (Thumbs.db, desktop.ini…) và báo số tệp đã bỏ qua.
    const usable = chosen.filter(file => !relPath(file) || (hosoTypes.includes(fileExt(file.name)) && !file.name.startsWith('.')))
    setSkipped(chosen.length - usable.length)
    // Gộp với tệp đã chọn, bỏ tệp trùng đường dẫn và dung lượng.
    const key = (file: File) => `${relPath(file) || file.name}|${file.size}`
    const merged = [...files]
    for (const file of usable) if (!merged.some(item => key(item) === key(file))) merged.push(file)
    onChange(merged)
  }

  return <div className="form-field full">
    <label htmlFor="f-files">Hồ sơ đính kèm (không bắt buộc)</label>
    <input ref={input} id="f-files" className="file-native" type="file" multiple accept={HOSO_ACCEPT} onChange={pick}
      aria-invalid={error ? true : undefined} aria-describedby={error ? 'files-error' : undefined} />
    <input ref={folder} className="file-native" type="file" tabIndex={-1} aria-hidden="true" multiple onChange={pick}
      {...({ webkitdirectory: '', directory: '' } as Record<string, string>)} />
    <div className="file-actions">
      <button type="button" className="file-drop" onClick={() => input.current?.click()}>
        <Paperclip aria-hidden="true" size={22} />
        <span><b>Chọn tệp hồ sơ</b><small>Ảnh chụp hoặc file giấy tờ</small></span>
      </button>
      <button type="button" className="file-drop" onClick={() => folder.current?.click()}>
        <FolderUp aria-hidden="true" size={22} />
        <span><b>Chọn cả thư mục hồ sơ</b><small>Giữ nguyên các thư mục con (dùng trên máy tính)</small></span>
      </button>
    </div>
    <p className="file-hint">Nhận ảnh JPG, PNG, WebP, PDF, Word. Tối đa {HOSO_MAX_FILES} tệp, mỗi tệp {formatSize(HOSO_MAX_FILE)}, tổng {formatSize(HOSO_MAX_TOTAL)}. Chưa có đủ giấy tờ thì có thể bỏ qua, gửi sau.</p>
    {skipped ? <p className="file-hint">Đã bỏ qua {skipped} tệp trong thư mục vì không phải ảnh, PDF hoặc Word.</p> : null}
    {files.length ? <ul className="file-list">
      {files.map(file => <li key={`${relPath(file) || file.name}-${file.size}`}>
        <FileText aria-hidden="true" size={18} />
        <span className="file-name">{relPath(file) || file.name}</span>
        <small>{formatSize(file.size)}</small>
        <button type="button" aria-label={`Bỏ tệp ${relPath(file) || file.name}`} onClick={() => onChange(files.filter(item => item !== file))}><X aria-hidden="true" size={16} /></button>
      </li>)}
    </ul> : null}
    {files.length ? <p className="file-total">{files.length} tệp · {formatSize(total)}</p> : null}
    {error ? <p className="field-error" id="files-error">{error}</p> : null}
  </div>
}
