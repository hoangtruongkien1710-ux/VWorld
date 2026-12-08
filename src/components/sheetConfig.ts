/** Chỉ dùng phía máy chủ: đã đặt GOOGLE_SCRIPT_URL (ứng dụng web Apps Script ghi vào Google Sheet) chưa. Không đọc giá trị ra trình duyệt. */
export const sheetConfigured = () => Boolean(process.env.GOOGLE_SCRIPT_URL?.trim())
