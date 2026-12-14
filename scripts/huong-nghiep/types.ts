import type { HnImage } from './images'

/** Khối nội dung bài: h2 = tiêu đề phụ, p = đoạn (có thể chứa [chữ](/duong-dan)), ul = danh sách gạch đầu dòng, quote = câu nhấn. */
export type Block = ['h2', string] | ['p', string] | ['ul', string[]] | ['quote', string]

export type Article = {
  slug: string
  title: string
  /** Tóm tắt, cũng là mô tả khi chia sẻ và trên Google (tối đa 300 ký tự). */
  excerpt: string
  image: HnImage
  alt: string
  body: Block[]
}

const intro = 'V World Group'

/** Đoạn kết nối với Chương trình Sinh viên và Doanh nghiệp, chỉ dùng thông tin trong tài liệu chương trình. */
export const closing = {
  chung: ['p', `Nếu bạn từ 18 đến 30 tuổi và muốn học nghề theo hướng thực hành, hãy tìm hiểu [Chương trình Sinh viên và Doanh nghiệp](/chuong-trinh) của ${intro}: hệ cao đẳng nghề, 30% lý thuyết tại trường và 70% thực hành tại doanh nghiệp, toàn khóa 03 năm, gồm 4 ngành. Cần được tư vấn, bạn có thể [để lại thông tin tại trang Liên hệ](/lien-he).`],
  dien: ['p', `Ngành Điện công nghiệp là một trong 4 ngành của [Chương trình Sinh viên và Doanh nghiệp](/chuong-trinh) do ${intro} kết nối, dành cho người từ 18 đến 30 tuổi, hệ cao đẳng nghề, 30% lý thuyết tại trường và 70% thực hành tại doanh nghiệp, toàn khóa 03 năm. Muốn biết thêm, bạn có thể [liên hệ để được tư vấn](/lien-he).`],
  cokhi: ['p', `Ngành Cơ khí cắt gọt kim loại là một trong 4 ngành của [Chương trình Sinh viên và Doanh nghiệp](/chuong-trinh) do ${intro} kết nối, dành cho người từ 18 đến 30 tuổi, hệ cao đẳng nghề, 30% lý thuyết tại trường và 70% thực hành tại doanh nghiệp, toàn khóa 03 năm. Muốn biết thêm, bạn có thể [liên hệ để được tư vấn](/lien-he).`],
  oto: ['p', `Ngành Công nghệ lắp ráp và sửa chữa ô tô là một trong 4 ngành của [Chương trình Sinh viên và Doanh nghiệp](/chuong-trinh) do ${intro} kết nối, dành cho người từ 18 đến 30 tuổi, hệ cao đẳng nghề, 30% lý thuyết tại trường và 70% thực hành tại doanh nghiệp, toàn khóa 03 năm. Muốn biết thêm, bạn có thể [liên hệ để được tư vấn](/lien-he).`],
  han: ['p', `Ngành Hàn / Điện lạnh là một trong 4 ngành của [Chương trình Sinh viên và Doanh nghiệp](/chuong-trinh) do ${intro} kết nối, dành cho người từ 18 đến 30 tuổi, hệ cao đẳng nghề, 30% lý thuyết tại trường và 70% thực hành tại doanh nghiệp, toàn khóa 03 năm. Muốn biết thêm, bạn có thể [liên hệ để được tư vấn](/lien-he).`],
} as const satisfies Record<string, Block>
