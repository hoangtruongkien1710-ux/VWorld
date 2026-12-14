import type { CollectionConfig } from 'payload'
import { revalidatePath } from 'next/cache'

export const newsCategoryOptions = [
  { label: 'Hoạt động của V World Group', value: 'hoat-dong-v-world-group' },
  { label: 'Sinh viên tại trường', value: 'sinh-vien-tai-truong' },
  { label: 'Sinh viên tại doanh nghiệp', value: 'sinh-vien-tai-doanh-nghiep' },
  { label: 'Hướng nghiệp', value: 'huong-nghiep' },
  { label: 'Tuyển sinh', value: 'tuyen-sinh' },
]

/** Tiêu đề tiếng Việt → đường dẫn không dấu, ví dụ "Lễ khai giảng" → "le-khai-giang". */
export const slugify = (text: string) => text
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 90)

const refresh = () => {
  // Cập nhật ngay các trang tin tức sau khi xuất bản/sửa/xóa (lỗi ngoài ngữ cảnh Next, ví dụ khi chạy seed, được bỏ qua).
  try {
    revalidatePath('/tin-tuc', 'layout')
    revalidatePath('/hoat-dong')
    revalidatePath('/sitemap.xml')
  } catch { /* không chạy trong Next */ }
}

export const News: CollectionConfig = {
  slug: 'news',
  labels: { singular: 'Bài tin tức', plural: 'Tin tức & sự kiện' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'category', 'date', '_status', 'updatedAt'], group: 'Tin tức' },
  versions: { drafts: true, maxPerDoc: 15 },
  access: {
    // Khách chỉ đọc được bài đã xuất bản; nhân sự đăng nhập thấy cả bản nháp.
    read: ({ req }) => req.user ? true : { _status: { equals: 'published' } },
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  hooks: {
    beforeValidate: [({ data }) => {
      if (data && !data.slug && typeof data.title === 'string') data.slug = slugify(data.title)
      if (data && typeof data.slug === 'string') data.slug = slugify(data.slug)
      return data
    }],
    afterChange: [({ doc }) => { refresh(); return doc }],
    afterDelete: [({ doc }) => { refresh(); return doc }],
  },
  fields: [
    { name: 'title', type: 'text', required: true, label: 'Tiêu đề bài viết', maxLength: 160 },
    { name: 'slug', type: 'text', required: true, unique: true, index: true, label: 'Đường dẫn (tự tạo từ tiêu đề)', admin: { position: 'sidebar', description: 'Để trống để tự tạo. Đổi đường dẫn sau khi đăng sẽ làm link cũ không mở được.' } },
    { name: 'category', type: 'select', required: true, label: 'Danh mục', options: newsCategoryOptions, admin: { position: 'sidebar' } },
    { name: 'date', type: 'date', label: 'Ngày diễn ra (không bắt buộc)', admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly', displayFormat: 'dd/MM/yyyy' }, description: 'Chỉ ghi khi biết chắc ngày. Để trống thì bài không hiện ngày.' } },
    { name: 'excerpt', type: 'textarea', required: true, label: 'Tóm tắt (hiện ở danh sách và đầu bài)', maxLength: 300 },
    { name: 'cover', type: 'upload', relationTo: 'media', required: true, label: 'Ảnh đại diện', admin: { description: 'Ảnh ngang, nên tỉ lệ 16:10. Hiện ở danh sách tin và khi chia sẻ lên Facebook/Zalo.' } },
    { name: 'content', type: 'richText', required: true, label: 'Nội dung bài viết' },
    {
      name: 'gallery', type: 'array', label: 'Thêm ảnh trình chiếu đầu bài (không bắt buộc)', labels: { singular: 'Ảnh', plural: 'Ảnh' },
      admin: { description: 'Có từ 2 ảnh trở lên (kể cả ảnh đại diện) thì đầu bài tự chạy slide.' },
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true, label: 'Ảnh' }],
    },
  ],
}
