// MOCK DATA - thay bằng nội dung thật hoặc chuyển vào Payload CMS sau
//
// Bài viết mẫu cho mục "Tin tức & sự kiện" (chủ dự án yêu cầu 08/12/2026, viết lại dài hơn cùng ngày).
// Chỉ dựa trên hoạt động và ảnh thật đã có trên website (chú thích trong album.json) và nội dung chương trình
// theo tài liệu công ty: 18–30 tuổi, 4 ngành, 30% lý thuyết – 70% thực hành, toàn khóa 03 năm, bằng cao đẳng nghề.
// KHÔNG bịa trích dẫn người thật, tên người, số liệu, thành tích, cam kết, học phí. Không "học bổng", không "chính quy".
// Ngày đăng: chỉ ghi khi biết chắc (đọc được trên băng rôn trong ảnh). Bài chưa rõ ngày để `date` trống
// và giao diện không hiện ngày. Thứ tự trong mảng = thứ tự hiển thị. Thời gian đọc tự tính theo số chữ.

import { photo, type AlbumPhoto } from '../components/photos'
import { phoneDisplay } from '../components/site'

export const newsCategories = [
  { slug: 'hoat-dong-v-world-group', name: 'Hoạt động của V World Group' },
  { slug: 'sinh-vien-tai-truong', name: 'Sinh viên tại trường' },
  { slug: 'sinh-vien-tai-doanh-nghiep', name: 'Sinh viên tại doanh nghiệp' },
  /** Tin hướng nghiệp, kể cả tin từ bên ngoài công ty (chủ dự án tự đăng). */
  { slug: 'huong-nghiep', name: 'Hướng nghiệp' },
  /** Tin tuyển sinh của các trường (chủ dự án tự đăng). */
  { slug: 'tuyen-sinh', name: 'Tuyển sinh' },
] as const

export type NewsCategorySlug = (typeof newsCategories)[number]['slug']

export type NewsBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'image'; id: string }
  | { type: 'list'; items: string[] }
  /** Câu nhấn của bài (khẩu hiệu chương trình), không phải trích lời người thật. */
  | { type: 'highlight'; text: string }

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

const majors = ['Điện công nghiệp', 'Cơ khí cắt gọt kim loại', 'Công nghệ lắp ráp và sửa chữa ô tô', 'Hàn / Điện lạnh']
const programFacts = [
  'Dành cho người từ 18 đến 30 tuổi.',
  'Học 1 trong 4 ngành: Điện công nghiệp; Cơ khí cắt gọt kim loại; Công nghệ lắp ráp và sửa chữa ô tô; Hàn / Điện lạnh.',
  'Toàn khóa 03 năm: 30% lý thuyết tại trường, 70% thực hành tại doanh nghiệp.',
  'Tốt nghiệp nhận bằng cao đẳng nghề.',
]
const contact = `Học sinh, phụ huynh và nhà trường quan tâm đến chương trình Sinh viên và Doanh nghiệp có thể gọi ${phoneDisplay} hoặc để lại thông tin tại trang Liên hệ, V World Group sẽ tư vấn chi tiết về ngành học, trường học và hồ sơ đăng ký.`

type Draft = Omit<NewsPost, 'readingMinutes'>

const drafts: Draft[] = [
  {
    id: 'n01', slug: 'tu-van-huong-nghiep-thpt-giap-hai-2026',
    title: 'Chương trình tư vấn, hướng nghiệp năm 2026 tại Trường THPT Giáp Hải, Bắc Ninh',
    excerpt: 'Trước ngưỡng cửa chọn nghề, học sinh Trường THPT Giáp Hải được giới thiệu một hướng đi khác: vừa học nghề tại trường cao đẳng, vừa thực hành ngay tại doanh nghiệp sản xuất.',
    category: 'hoat-dong-v-world-group', date: '2026-01-22',
    cover: 'c1', gallery: ['c1', 'c3', 'c4', 'c5'],
    content: [
      { type: 'p', text: 'Chọn trường, chọn nghề sau THPT luôn là câu hỏi lớn của mỗi gia đình. Ngày 22/01/2026, V World Group có mặt tại Chương trình tư vấn, hướng nghiệp học sinh THPT năm 2026 của Trường THPT Giáp Hải, Bắc Ninh, mang đến cho học sinh thêm một lựa chọn: học nghề gắn liền với nhà máy.' },
      { type: 'h2', text: 'Một con đường học nghề gắn với thực tế' },
      { type: 'p', text: 'Tại buổi tư vấn, V World Group giới thiệu chương trình Sinh viên và Doanh nghiệp, mô hình kết nối giữa trường cao đẳng và doanh nghiệp sản xuất. Người học không chỉ ngồi trên giảng đường mà còn được đưa đến nhà xưởng để rèn tay nghề trong môi trường làm việc thật.' },
      { type: 'list', items: programFacts },
      { type: 'image', id: 'c3' },
      { type: 'h2', text: 'Vì sao nên tìm hiểu sớm?' },
      { type: 'p', text: 'Hiểu rõ ngành học, thời gian đào tạo và cách học trước khi tốt nghiệp THPT giúp học sinh và phụ huynh có thêm thời gian cân nhắc, chuẩn bị hồ sơ và chọn đúng ngành phù hợp với sở thích, năng lực của mình.' },
      { type: 'highlight', text: 'Học đi đôi với hành, tay nghề tăng theo từng năm.' },
      { type: 'p', text: 'Tư vấn tại trường THPT là một trong những hoạt động của V World Group nhằm đưa thông tin chương trình đến gần hơn với học sinh và gia đình.' },
      { type: 'p', text: contact },
    ],
  },
  {
    id: 'n02', slug: 'trao-doi-hop-tac-cao-dang-gtvt-trung-uong-ii',
    title: 'Trao đổi hợp tác tại Trường Cao đẳng GTVT Trung ương II',
    excerpt: 'V World Group làm việc với Trường Cao đẳng GTVT Trung ương II, trao đổi về mô hình sinh viên học lý thuyết tại trường và thực hành tại doanh nghiệp sản xuất.',
    category: 'hoat-dong-v-world-group',
    cover: 'ht-gtvt-tw2', gallery: ['ht-gtvt-tw2', 'c26'],
    content: [
      { type: 'p', text: 'Một chương trình đào tạo nghề hiệu quả cần sự phối hợp chặt chẽ giữa nhà trường và doanh nghiệp. Với tinh thần đó, V World Group đã tham gia chương trình trao đổi hợp tác tại Trường Cao đẳng GTVT Trung ương II.' },
      { type: 'h2', text: 'Nội dung trao đổi' },
      { type: 'p', text: 'Buổi làm việc xoay quanh mô hình của chương trình Sinh viên và Doanh nghiệp: nhà trường phụ trách phần lý thuyết, doanh nghiệp sản xuất là nơi sinh viên thực hành. Hai phần này được sắp xếp theo lộ trình 03 năm, với tỉ lệ 30% lý thuyết và 70% thực hành.' },
      { type: 'image', id: 'c26' },
      { type: 'h2', text: 'Vai trò cầu nối của V World Group' },
      { type: 'p', text: 'V World Group đóng vai trò kết nối: giới thiệu chương trình tới người học, phối hợp với nhà trường trong khâu đào tạo và kết nối với doanh nghiệp tiếp nhận sinh viên thực hành.' },
      { type: 'list', items: ['Nhà trường: đào tạo lý thuyết, cấp bằng cao đẳng nghề.', 'Doanh nghiệp: nơi sinh viên thực hành tại nhà xưởng, dây chuyền.', 'V World Group: kết nối người học, nhà trường và doanh nghiệp.'] },
      { type: 'p', text: 'Những buổi trao đổi như thế này giúp các bên thống nhất cách làm, để sinh viên được học và thực hành đúng ngành đã đăng ký.' },
      { type: 'p', text: contact },
    ],
  },
  {
    id: 'n03', slug: 'lam-viec-cao-dang-nghe-viet-nam-han-quoc',
    title: 'Làm việc với Trường Cao đẳng nghề Việt Nam – Hàn Quốc thành phố Hà Nội',
    excerpt: 'Chuyến thăm và làm việc của V World Group tại Trường Cao đẳng nghề Việt Nam – Hàn Quốc thành phố Hà Nội, một trong các trường liên kết của chương trình.',
    category: 'hoat-dong-v-world-group',
    cover: 'ht-viet-han', gallery: ['ht-viet-han', 'ht-viet-han-2'],
    content: [
      { type: 'p', text: 'Chất lượng đào tạo nghề bắt đầu từ ngôi trường người học theo học. V World Group đã thăm và làm việc với Trường Cao đẳng nghề Việt Nam – Hàn Quốc thành phố Hà Nội, một trong các trường liên kết của chương trình Sinh viên và Doanh nghiệp.' },
      { type: 'h2', text: 'Trường liên kết của chương trình' },
      { type: 'p', text: 'Theo đề án của chương trình, sinh viên học tại các trường liên kết, trong đó có Trường Cao đẳng nghề số 1 – Bộ Quốc phòng và Trường Cao đẳng nghề Việt Nam – Hàn Quốc thành phố Hà Nội. Sau khi hoàn thành chương trình, sinh viên nhận bằng cao đẳng nghề.' },
      { type: 'image', id: 'ht-viet-han-2' },
      { type: 'h2', text: 'Bốn ngành đào tạo' },
      { type: 'p', text: 'Chương trình tập trung vào các ngành kỹ thuật gắn với sản xuất công nghiệp:' },
      { type: 'list', items: majors },
      { type: 'p', text: 'Mỗi ngành đều theo lộ trình 03 năm, kết hợp lý thuyết tại trường với thời gian dài thực hành tại doanh nghiệp, giúp sinh viên làm quen với công việc ngay trong quá trình học.' },
      { type: 'p', text: contact },
    ],
  },
  {
    id: 'n04', slug: 'gioi-thieu-chuong-trinh-tai-cac-truong-ha-noi',
    title: 'Giới thiệu chương trình tại Trường Cao đẳng Công nghệ cao Hà Nội và Trường Trung cấp Kinh tế và Du lịch Hà Nội',
    excerpt: 'V World Group tiếp tục mở rộng kết nối với các trường tại Hà Nội, giới thiệu mô hình học nghề kết hợp thực hành tại doanh nghiệp.',
    category: 'hoat-dong-v-world-group',
    cover: 'ht-cong-nghe-cao-ha-noi', gallery: ['ht-cong-nghe-cao-ha-noi', 'ht-kinh-te-du-lich-ha-noi'],
    content: [
      { type: 'p', text: 'Mở rộng kết nối với các cơ sở giáo dục nghề nghiệp là cách để chương trình Sinh viên và Doanh nghiệp đến được với nhiều người học hơn. V World Group đã làm việc tại Trường Cao đẳng Công nghệ cao Hà Nội và giới thiệu chương trình tại Trường Trung cấp Kinh tế và Du lịch Hà Nội.' },
      { type: 'h2', text: 'Làm việc tại Trường Cao đẳng Công nghệ cao Hà Nội' },
      { type: 'p', text: 'Tại buổi làm việc, V World Group trình bày mô hình đào tạo của chương trình: sinh viên học lý thuyết tại trường và dành phần lớn thời gian thực hành tại doanh nghiệp sản xuất.' },
      { type: 'h2', text: 'Giới thiệu chương trình tới học sinh, sinh viên' },
      { type: 'p', text: 'Tại Trường Trung cấp Kinh tế và Du lịch Hà Nội, V World Group giới thiệu những thông tin cơ bản của chương trình:' },
      { type: 'list', items: programFacts },
      { type: 'image', id: 'ht-kinh-te-du-lich-ha-noi' },
      { type: 'p', text: 'Mỗi buổi giới thiệu là dịp để người học hỏi trực tiếp về ngành học, lộ trình và hồ sơ, từ đó tự tin hơn khi lựa chọn con đường của mình.' },
      { type: 'p', text: contact },
    ],
  },
  {
    id: 'n05', slug: 'le-khai-giang-cao-dang-bach-khoa-viet-nam',
    title: 'Lễ khai giảng của sinh viên chương trình tại Trường Cao đẳng Bách khoa Việt Nam',
    excerpt: 'Trong không khí chào mừng tân sinh viên K14, sinh viên chương trình Sinh viên và Doanh nghiệp chính thức bước vào hành trình 03 năm học nghề.',
    category: 'sinh-vien-tai-truong',
    cover: 'a16', gallery: ['a16', 'a18', 'a17', 'a19'],
    content: [
      { type: 'p', text: 'Lễ khai giảng luôn là cột mốc đáng nhớ của mỗi sinh viên. Tại Trường Cao đẳng Bách khoa Việt Nam, sinh viên chương trình Sinh viên và Doanh nghiệp đã dự lễ khai giảng trong chương trình chào mừng tân sinh viên K14 của trường, với sự có mặt của V World Group.' },
      { type: 'image', id: 'a18' },
      { type: 'h2', text: 'Bắt đầu hành trình 03 năm' },
      { type: 'p', text: 'Từ buổi lễ này, các bạn sinh viên bước vào lộ trình 03 năm của chương trình. Phần lý thuyết học tại trường chiếm 30% thời lượng, còn 70% là thời gian thực hành tại doanh nghiệp sản xuất.' },
      { type: 'highlight', text: 'Học tại trường, rèn nghề tại nhà máy.' },
      { type: 'h2', text: 'Những điều tân sinh viên cần nhớ' },
      { type: 'list', items: ['Theo dõi lịch học lý thuyết tại trường.', 'Chuẩn bị cho giai đoạn thực hành tại doanh nghiệp.', 'Liên hệ V World Group khi cần hỗ trợ trong quá trình học.'] },
      { type: 'p', text: 'V World Group đồng hành cùng sinh viên từ ngày đầu nhập học, kết nối giữa nhà trường và doanh nghiệp trong suốt quá trình đào tạo.' },
      { type: 'p', text: contact },
    ],
  },
  {
    id: 'n06', slug: 'le-khai-giang-cao-dang-cong-nghe-ha-noi',
    title: 'Lễ khai giảng của sinh viên chương trình tại Trường Cao đẳng Công nghệ Hà Nội',
    excerpt: 'Sinh viên chương trình Sinh viên và Doanh nghiệp dự lễ khai giảng tại Trường Cao đẳng Công nghệ Hà Nội, mở đầu chặng đường học đi đôi với hành.',
    category: 'sinh-vien-tai-truong',
    cover: 'a21', gallery: ['a21', 'a20', 'a22', 'a23'],
    content: [
      { type: 'p', text: 'Một năm học mới, một khởi đầu mới. Sinh viên chương trình Sinh viên và Doanh nghiệp đã dự lễ khai giảng tại Trường Cao đẳng Công nghệ Hà Nội. V World Group có mặt cùng sinh viên trong buổi lễ.' },
      { type: 'image', id: 'a20' },
      { type: 'h2', text: 'Học đi đôi với hành' },
      { type: 'p', text: 'Điểm khác biệt của chương trình nằm ở cách học: kiến thức nền được học tại trường, sau đó sinh viên thực hành tại doanh nghiệp sản xuất theo lộ trình. Cách học này giúp sinh viên vừa nắm lý thuyết, vừa quen với môi trường làm việc thực tế.' },
      { type: 'h2', text: 'Ngành học của chương trình' },
      { type: 'list', items: majors },
      { type: 'p', text: 'Đây đều là các ngành kỹ thuật phục vụ sản xuất công nghiệp; phần lớn thời gian khóa học, sinh viên thực hành tại doanh nghiệp sản xuất.' },
      { type: 'p', text: contact },
    ],
  },
  {
    id: 'n07', slug: 'le-khai-giang-cao-dang-viglacera',
    title: 'Chào mừng tân sinh viên cao đẳng ĐCN K26 tại Trường Cao đẳng Viglacera',
    excerpt: 'Sinh viên chương trình Sinh viên và Doanh nghiệp dự lễ khai giảng trong chương trình chào mừng tân sinh viên cao đẳng ĐCN K26 tại Trường Cao đẳng Viglacera.',
    category: 'sinh-vien-tai-truong',
    cover: 'a12', gallery: ['a12', 'a11', 'a13', 'a10'],
    content: [
      { type: 'p', text: 'Không khí năm học mới đến với Trường Cao đẳng Viglacera trong chương trình chào mừng tân sinh viên cao đẳng ĐCN K26. Sinh viên chương trình Sinh viên và Doanh nghiệp cũng có mặt trong lễ khai giảng này.' },
      { type: 'image', id: 'a11' },
      { type: 'h2', text: 'Chương trình dành cho ai?' },
      { type: 'p', text: 'Chương trình Sinh viên và Doanh nghiệp dành cho người từ 18 đến 30 tuổi muốn học một nghề kỹ thuật bài bản và có thời gian thực hành dài tại doanh nghiệp.' },
      { type: 'h2', text: 'Lộ trình học' },
      { type: 'list', items: ['Học lý thuyết tại trường: 30% thời lượng.', 'Thực hành tại doanh nghiệp sản xuất: 70% thời lượng.', 'Toàn khóa 03 năm, tốt nghiệp nhận bằng cao đẳng nghề.'] },
      { type: 'highlight', text: 'Kết nối sinh viên với doanh nghiệp.' },
      { type: 'p', text: 'V World Group tiếp tục đồng hành cùng sinh viên trong suốt khóa học, từ giai đoạn học tại trường đến khi thực hành tại doanh nghiệp.' },
      { type: 'p', text: contact },
    ],
  },
  {
    id: 'n08', slug: 'sinh-vien-hoc-tap-lam-viec-nhom-tai-truong',
    title: 'Sinh viên học tập, làm việc nhóm tại trường',
    excerpt: 'Phần lý thuyết chiếm 30% chương trình: sinh viên học kiến thức nền của ngành và làm việc nhóm tại trường trước khi đến doanh nghiệp.',
    category: 'sinh-vien-tai-truong',
    cover: 'hoc1', gallery: ['hoc1', 'hoc3', 'hoc6', 'hoc9'],
    content: [
      { type: 'p', text: 'Trước khi bước vào nhà xưởng, mỗi sinh viên cần một nền tảng kiến thức vững. Đó là lý do phần học tại trường giữ vai trò quan trọng trong chương trình Sinh viên và Doanh nghiệp.' },
      { type: 'image', id: 'hoc3' },
      { type: 'h2', text: '30% lý thuyết, nền móng cho tay nghề' },
      { type: 'p', text: 'Tại trường, sinh viên học tập và làm việc nhóm. Phần lý thuyết chiếm 30% thời lượng chương trình, giúp sinh viên hiểu nguyên lý, quy trình và yêu cầu an toàn của ngành học.' },
      { type: 'h2', text: 'Làm việc nhóm từ trên lớp' },
      { type: 'p', text: 'Các hoạt động nhóm giúp sinh viên quen với việc trao đổi, phối hợp và cùng giải quyết vấn đề, những kỹ năng cần thiết khi làm việc trong môi trường sản xuất.' },
      { type: 'image', id: 'hoc6' },
      { type: 'p', text: 'Sau phần học tại trường, sinh viên chuyển sang giai đoạn thực hành tại doanh nghiệp, nơi kiến thức được áp dụng vào công việc cụ thể.' },
      { type: 'p', text: contact },
    ],
  },
  {
    id: 'n09', slug: 'sinh-vien-tap-trung-truoc-khi-den-doanh-nghiep',
    title: 'Sinh viên tập trung trước khi đến doanh nghiệp thực hành',
    excerpt: 'Khoảnh khắc chuẩn bị lên đường: sinh viên tập trung trước khi đến doanh nghiệp, bắt đầu phần 70% thực hành của chương trình.',
    category: 'sinh-vien-tai-doanh-nghiep',
    cover: 'thuchanh6', gallery: ['thuchanh6', 'thuchanh7', 'thuchanh8'],
    content: [
      { type: 'p', text: 'Sau thời gian học tại trường, sinh viên chương trình Sinh viên và Doanh nghiệp bước sang chặng quan trọng nhất: thực hành tại doanh nghiệp. Trước khi lên đường, các bạn tập trung để chuẩn bị cho giai đoạn mới.' },
      { type: 'image', id: 'thuchanh7' },
      { type: 'h2', text: '70% thời gian thực hành' },
      { type: 'p', text: 'Phần thực hành tại doanh nghiệp chiếm 70% thời lượng chương trình. Đây là thời gian sinh viên làm quen với nhà xưởng, dây chuyền và cách làm việc trong môi trường sản xuất thật.' },
      { type: 'h2', text: 'Chuẩn bị cho ngày đầu tại doanh nghiệp' },
      { type: 'list', items: ['Nắm lịch trình và địa điểm thực hành.', 'Tuân thủ nội quy, quy định an toàn của doanh nghiệp.', 'Giữ liên lạc với V World Group trong quá trình thực hành.'] },
      { type: 'highlight', text: 'Tay nghề tăng theo từng năm.' },
      { type: 'p', text: contact },
    ],
  },
  {
    id: 'n10', slug: 'sinh-vien-truoc-nha-xuong-doanh-nghiep',
    title: 'Sinh viên đến nhà xưởng doanh nghiệp tiếp nhận thực hành',
    excerpt: 'Sinh viên có mặt trước nhà xưởng của doanh nghiệp tiếp nhận, sẵn sàng cho giai đoạn thực hành trong môi trường sản xuất.',
    category: 'sinh-vien-tai-doanh-nghiep',
    cover: 'thuchanh4', gallery: ['thuchanh4', 'thuchanh5'],
    content: [
      { type: 'p', text: 'Nhà xưởng của doanh nghiệp tiếp nhận là nơi sinh viên chương trình Sinh viên và Doanh nghiệp sẽ gắn bó trong phần lớn thời gian khóa học. Những ngày đầu đến doanh nghiệp đánh dấu bước chuyển từ lớp học sang công việc thực tế.' },
      { type: 'image', id: 'thuchanh5' },
      { type: 'h2', text: 'Làm quen với môi trường sản xuất' },
      { type: 'p', text: 'Tại doanh nghiệp, sinh viên làm quen với nhà xưởng, dây chuyền sản xuất và cách tổ chức công việc. Đây là cơ hội để áp dụng kiến thức đã học tại trường vào công việc cụ thể.' },
      { type: 'h2', text: 'Vì sao thực hành tại doanh nghiệp quan trọng?' },
      { type: 'list', items: ['Học trong môi trường nhà xưởng thực tế.', 'Hiểu quy trình và yêu cầu của nhà máy.', 'Rèn tác phong làm việc ngay trong quá trình học.'] },
      { type: 'p', text: 'Mô hình học nghề gắn với doanh nghiệp giúp sinh viên tự tin hơn với lựa chọn nghề nghiệp của mình.' },
      { type: 'p', text: contact },
    ],
  },
  {
    id: 'n11', slug: 'sinh-vien-tham-quan-huong-dan-tai-day-chuyen',
    title: 'Sinh viên tham quan khu sản xuất, được hướng dẫn tại dây chuyền',
    excerpt: 'Từ tham quan khu sản xuất đến được hướng dẫn tại dây chuyền: những bước đầu tiên của sinh viên trong môi trường nhà máy.',
    category: 'sinh-vien-tai-doanh-nghiep',
    cover: 'thuchanh1', gallery: ['thuchanh1', 'thuchanh9', 'thuchanh2', 'thuchanh10'],
    content: [
      { type: 'p', text: 'Muốn làm tốt công việc, trước hết phải hiểu nơi mình làm việc. Sinh viên chương trình Sinh viên và Doanh nghiệp được tham quan khu sản xuất tại doanh nghiệp trước khi bắt tay vào thực hành.' },
      { type: 'image', id: 'thuchanh9' },
      { type: 'h2', text: 'Tham quan khu sản xuất' },
      { type: 'p', text: 'Buổi tham quan giúp sinh viên hình dung tổng thể về nhà máy: khu vực sản xuất, dây chuyền và cách các công đoạn nối tiếp nhau.' },
      { type: 'h2', text: 'Được hướng dẫn tại dây chuyền' },
      { type: 'p', text: 'Sau đó, sinh viên được hướng dẫn tại dây chuyền sản xuất và xưởng sản xuất của doanh nghiệp. Đây là phần 70% thực hành của chương trình, nơi tay nghề được rèn qua từng ngày làm việc.' },
      { type: 'image', id: 'thuchanh2' },
      { type: 'highlight', text: 'Học đi đôi với hành.' },
      { type: 'p', text: contact },
    ],
  },
]

/** Thời gian đọc ước tính: khoảng 200 chữ/phút, tối thiểu 1 phút. */
function readingMinutes(post: Draft) {
  const text = [post.title, post.excerpt, ...post.content.map(block =>
    block.type === 'list' ? block.items.join(' ') : block.type === 'image' ? '' : block.text)].join(' ')
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200))
}

export const newsPosts: NewsPost[] = drafts.map(post => ({ ...post, readingMinutes: readingMinutes(post) }))

export const categoryName = (slug: string) => newsCategories.find(item => item.slug === slug)?.name ?? ''
export const findPost = (slug: string) => newsPosts.find(item => item.slug === slug)
export const postsIn = (slug: string) => newsPosts.filter(item => item.category === slug)
export const coverOf = (post: NewsPost): AlbumPhoto => photo(post.cover)
export const formatDate = (iso?: string) => iso ? iso.split('-').reverse().join('/') : ''
