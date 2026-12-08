// MOCK DATA - thay bằng nội dung thật hoặc chuyển vào Payload CMS sau
//
// Bài viết mẫu cho mục "Tin tức & sự kiện" (chủ dự án yêu cầu 08/12/2026).
// Chỉ dựa trên hoạt động và ảnh thật đã có trên website (chú thích trong album.json, nội dung chương trình
// theo tài liệu công ty). KHÔNG bịa trích dẫn, tên người, số liệu, thành tích, học phí.
// Ngày đăng: chỉ ghi khi biết chắc (đọc được trên băng rôn trong ảnh). Bài chưa rõ ngày để `date` trống
// và giao diện không hiện ngày (an toàn hơn ghi ngày giả). Thứ tự trong mảng = thứ tự hiển thị.

import { photo, type AlbumPhoto } from '../components/photos'

export const newsCategories = [
  { slug: 'hoat-dong-v-world-group', name: 'Hoạt động của V World Group' },
  { slug: 'sinh-vien-tai-truong', name: 'Sinh viên tại trường' },
  { slug: 'sinh-vien-tai-doanh-nghiep', name: 'Sinh viên tại doanh nghiệp' },
] as const

export type NewsCategorySlug = (typeof newsCategories)[number]['slug']

export type NewsBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'image'; id: string }

export type NewsPost = {
  id: string
  slug: string
  title: string
  excerpt: string
  category: NewsCategorySlug
  /** ISO yyyy-mm-dd, chỉ khi biết chắc ngày diễn ra. */
  date?: string
  readingMinutes: number
  cover: string
  gallery: string[]
  content: NewsBlock[]
}

const program = 'Chương trình Sinh viên và Doanh nghiệp dành cho người từ 18 đến 30 tuổi, học 4 ngành: Điện công nghiệp; Cơ khí cắt gọt kim loại; Công nghệ lắp ráp và sửa chữa ô tô; Hàn / Điện lạnh. Toàn khóa 03 năm, 30% lý thuyết tại trường và 70% thực hành tại doanh nghiệp, tốt nghiệp nhận bằng cao đẳng nghề.'

export const newsPosts: NewsPost[] = [
  {
    id: 'n01', slug: 'tu-van-huong-nghiep-thpt-giap-hai-2026',
    title: 'Chương trình tư vấn, hướng nghiệp năm 2026 tại Trường THPT Giáp Hải, Bắc Ninh',
    excerpt: 'V World Group giới thiệu chương trình Sinh viên và Doanh nghiệp tới học sinh khối THPT tại Trường THPT Giáp Hải, Bắc Ninh.',
    category: 'hoat-dong-v-world-group', date: '2026-01-22', readingMinutes: 2,
    cover: 'c1', gallery: ['c1', 'c3', 'c4', 'c5'],
    content: [
      { type: 'p', text: 'Ngày 22/01/2026, V World Group có mặt trong Chương trình tư vấn, hướng nghiệp học sinh THPT năm 2026 tại Trường THPT Giáp Hải, Bắc Ninh.' },
      { type: 'h2', text: 'Nội dung tư vấn' },
      { type: 'p', text: `Học sinh được giới thiệu về ${program}` },
      { type: 'image', id: 'c3' },
      { type: 'p', text: 'Học sinh và phụ huynh quan tâm có thể liên hệ V World Group để được tư vấn thêm về ngành học, trường học và hồ sơ đăng ký.' },
    ],
  },
  {
    id: 'n02', slug: 'trao-doi-hop-tac-cao-dang-gtvt-trung-uong-ii',
    title: 'Trao đổi hợp tác tại Trường Cao đẳng GTVT Trung ương II',
    excerpt: 'V World Group làm việc với Trường Cao đẳng GTVT Trung ương II về đào tạo và tiếp nhận sinh viên thực hành.',
    category: 'hoat-dong-v-world-group', readingMinutes: 2,
    cover: 'ht-gtvt-tw2', gallery: ['ht-gtvt-tw2', 'c26'],
    content: [
      { type: 'p', text: 'V World Group tham gia chương trình trao đổi hợp tác tại Trường Cao đẳng GTVT Trung ương II.' },
      { type: 'h2', text: 'Kết nối nhà trường với doanh nghiệp' },
      { type: 'p', text: 'Hai bên trao đổi về chương trình Sinh viên và Doanh nghiệp: sinh viên học lý thuyết tại trường và thực hành tại doanh nghiệp sản xuất.' },
      { type: 'image', id: 'c26' },
    ],
  },
  {
    id: 'n03', slug: 'lam-viec-cao-dang-nghe-viet-nam-han-quoc',
    title: 'Làm việc với Trường Cao đẳng nghề Việt Nam – Hàn Quốc thành phố Hà Nội',
    excerpt: 'V World Group thăm và làm việc với Trường Cao đẳng nghề Việt Nam – Hàn Quốc thành phố Hà Nội.',
    category: 'hoat-dong-v-world-group', readingMinutes: 2,
    cover: 'ht-viet-han', gallery: ['ht-viet-han', 'ht-viet-han-2'],
    content: [
      { type: 'p', text: 'V World Group thăm và làm việc với Trường Cao đẳng nghề Việt Nam – Hàn Quốc thành phố Hà Nội, một trong các trường liên kết của chương trình.' },
      { type: 'h2', text: 'Về chương trình' },
      { type: 'p', text: program },
      { type: 'image', id: 'ht-viet-han-2' },
    ],
  },
  {
    id: 'n04', slug: 'gioi-thieu-chuong-trinh-tai-cac-truong-ha-noi',
    title: 'Giới thiệu chương trình tại Trường Cao đẳng Công nghệ cao Hà Nội và Trường Trung cấp Kinh tế và Du lịch Hà Nội',
    excerpt: 'V World Group làm việc tại Trường Cao đẳng Công nghệ cao Hà Nội và giới thiệu chương trình tại Trường Trung cấp Kinh tế và Du lịch Hà Nội.',
    category: 'hoat-dong-v-world-group', readingMinutes: 2,
    cover: 'ht-cong-nghe-cao-ha-noi', gallery: ['ht-cong-nghe-cao-ha-noi', 'ht-kinh-te-du-lich-ha-noi'],
    content: [
      { type: 'p', text: 'V World Group làm việc tại Trường Cao đẳng Công nghệ cao Hà Nội về chương trình Sinh viên và Doanh nghiệp.' },
      { type: 'h2', text: 'Giới thiệu tới học sinh, sinh viên' },
      { type: 'p', text: 'V World Group cũng giới thiệu chương trình tại Trường Trung cấp Kinh tế và Du lịch Hà Nội.' },
      { type: 'image', id: 'ht-kinh-te-du-lich-ha-noi' },
    ],
  },
  {
    id: 'n05', slug: 'le-khai-giang-cao-dang-bach-khoa-viet-nam',
    title: 'Lễ khai giảng của sinh viên chương trình tại Trường Cao đẳng Bách khoa Việt Nam',
    excerpt: 'Sinh viên chương trình Sinh viên và Doanh nghiệp dự lễ khai giảng, chào mừng tân sinh viên K14 tại Trường Cao đẳng Bách khoa Việt Nam.',
    category: 'sinh-vien-tai-truong', readingMinutes: 2,
    cover: 'a16', gallery: ['a16', 'a18', 'a17', 'a19'],
    content: [
      { type: 'p', text: 'Sinh viên chương trình Sinh viên và Doanh nghiệp dự lễ khai giảng tại Trường Cao đẳng Bách khoa Việt Nam, trong chương trình chào mừng tân sinh viên K14 của trường. V World Group có mặt cùng sinh viên.' },
      { type: 'image', id: 'a18' },
      { type: 'h2', text: 'Khởi đầu khóa học 03 năm' },
      { type: 'p', text: 'Khóa học kéo dài 03 năm, gồm 30% lý thuyết tại trường và 70% thực hành tại doanh nghiệp.' },
    ],
  },
  {
    id: 'n06', slug: 'le-khai-giang-cao-dang-cong-nghe-ha-noi',
    title: 'Lễ khai giảng của sinh viên chương trình tại Trường Cao đẳng Công nghệ Hà Nội',
    excerpt: 'Sinh viên chương trình Sinh viên và Doanh nghiệp dự lễ khai giảng tại Trường Cao đẳng Công nghệ Hà Nội.',
    category: 'sinh-vien-tai-truong', readingMinutes: 2,
    cover: 'a21', gallery: ['a21', 'a20', 'a22', 'a23'],
    content: [
      { type: 'p', text: 'Sinh viên chương trình Sinh viên và Doanh nghiệp dự lễ khai giảng tại Trường Cao đẳng Công nghệ Hà Nội. V World Group có mặt cùng sinh viên trong buổi lễ.' },
      { type: 'image', id: 'a20' },
      { type: 'h2', text: 'Học đi đôi với hành' },
      { type: 'p', text: 'Sau phần học tại trường, sinh viên thực hành tại doanh nghiệp sản xuất theo lộ trình của chương trình.' },
    ],
  },
  {
    id: 'n07', slug: 'le-khai-giang-cao-dang-viglacera',
    title: 'Chào mừng tân sinh viên cao đẳng ĐCN K26 tại Trường Cao đẳng Viglacera',
    excerpt: 'Sinh viên chương trình Sinh viên và Doanh nghiệp dự lễ khai giảng, chào mừng tân sinh viên cao đẳng ĐCN K26 tại Trường Cao đẳng Viglacera.',
    category: 'sinh-vien-tai-truong', readingMinutes: 2,
    cover: 'a12', gallery: ['a12', 'a11', 'a13', 'a10'],
    content: [
      { type: 'p', text: 'Sinh viên chương trình Sinh viên và Doanh nghiệp dự lễ khai giảng tại Trường Cao đẳng Viglacera, trong chương trình chào mừng tân sinh viên cao đẳng ĐCN K26.' },
      { type: 'image', id: 'a11' },
      { type: 'h2', text: 'Ngành học của chương trình' },
      { type: 'p', text: 'Chương trình có 4 ngành: Điện công nghiệp; Cơ khí cắt gọt kim loại; Công nghệ lắp ráp và sửa chữa ô tô; Hàn / Điện lạnh.' },
    ],
  },
  {
    id: 'n08', slug: 'sinh-vien-hoc-tap-lam-viec-nhom-tai-truong',
    title: 'Sinh viên học tập, làm việc nhóm tại trường',
    excerpt: 'Phần lý thuyết của chương trình: sinh viên học tập và làm việc nhóm tại trường.',
    category: 'sinh-vien-tai-truong', readingMinutes: 2,
    cover: 'hoc1', gallery: ['hoc1', 'hoc3', 'hoc6', 'hoc9'],
    content: [
      { type: 'p', text: 'Sinh viên chương trình Sinh viên và Doanh nghiệp học tập, làm việc nhóm tại trường. Đây là phần 30% lý thuyết của chương trình.' },
      { type: 'image', id: 'hoc3' },
      { type: 'h2', text: 'Chuẩn bị trước khi thực hành' },
      { type: 'p', text: 'Phần học tại trường giúp sinh viên nắm kiến thức nền của ngành trước khi đến doanh nghiệp thực hành.' },
      { type: 'image', id: 'hoc6' },
    ],
  },
  {
    id: 'n09', slug: 'sinh-vien-tap-trung-truoc-khi-den-doanh-nghiep',
    title: 'Sinh viên tập trung trước khi đến doanh nghiệp thực hành',
    excerpt: 'Sinh viên tập trung trước khi đến doanh nghiệp, bắt đầu phần thực hành của chương trình.',
    category: 'sinh-vien-tai-doanh-nghiep', readingMinutes: 2,
    cover: 'thuchanh6', gallery: ['thuchanh6', 'thuchanh7', 'thuchanh8'],
    content: [
      { type: 'p', text: 'Sinh viên chương trình Sinh viên và Doanh nghiệp tập trung trước khi đến doanh nghiệp thực hành.' },
      { type: 'image', id: 'thuchanh7' },
      { type: 'h2', text: '70% thời gian thực hành' },
      { type: 'p', text: 'Phần thực hành tại doanh nghiệp chiếm 70% thời lượng chương trình.' },
    ],
  },
  {
    id: 'n10', slug: 'sinh-vien-truoc-nha-xuong-doanh-nghiep',
    title: 'Sinh viên đến nhà xưởng doanh nghiệp tiếp nhận thực hành',
    excerpt: 'Sinh viên có mặt trước nhà xưởng của doanh nghiệp tiếp nhận thực hành.',
    category: 'sinh-vien-tai-doanh-nghiep', readingMinutes: 1,
    cover: 'thuchanh4', gallery: ['thuchanh4', 'thuchanh5'],
    content: [
      { type: 'p', text: 'Sinh viên chương trình Sinh viên và Doanh nghiệp đến nhà xưởng của doanh nghiệp tiếp nhận thực hành.' },
      { type: 'image', id: 'thuchanh5' },
      { type: 'h2', text: 'Làm quen với môi trường sản xuất' },
      { type: 'p', text: 'Tại doanh nghiệp, sinh viên làm quen với nhà xưởng và dây chuyền sản xuất.' },
    ],
  },
  {
    id: 'n11', slug: 'sinh-vien-tham-quan-huong-dan-tai-day-chuyen',
    title: 'Sinh viên tham quan khu sản xuất, được hướng dẫn tại dây chuyền',
    excerpt: 'Sinh viên tham quan khu sản xuất và được hướng dẫn tại dây chuyền, xưởng sản xuất của doanh nghiệp.',
    category: 'sinh-vien-tai-doanh-nghiep', readingMinutes: 2,
    cover: 'thuchanh1', gallery: ['thuchanh1', 'thuchanh9', 'thuchanh2', 'thuchanh10'],
    content: [
      { type: 'p', text: 'Sinh viên chương trình Sinh viên và Doanh nghiệp tham quan khu sản xuất tại doanh nghiệp.' },
      { type: 'image', id: 'thuchanh9' },
      { type: 'h2', text: 'Hướng dẫn tại dây chuyền' },
      { type: 'p', text: 'Sinh viên được hướng dẫn tại dây chuyền sản xuất và xưởng sản xuất của doanh nghiệp.' },
      { type: 'image', id: 'thuchanh2' },
    ],
  },
]

export const categoryName = (slug: string) => newsCategories.find(item => item.slug === slug)?.name ?? ''
export const findPost = (slug: string) => newsPosts.find(item => item.slug === slug)
export const postsIn = (slug: string) => newsPosts.filter(item => item.category === slug)
export const coverOf = (post: NewsPost): AlbumPhoto => photo(post.cover)
export const formatDate = (iso?: string) => iso ? iso.split('-').reverse().join('/') : ''
