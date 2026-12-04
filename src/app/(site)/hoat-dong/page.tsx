import type { Metadata } from 'next'
import { IconBadge, PageIntro } from '../../../components/site'
import { PhotoSlides } from '../../../components/PhotoSlides'
import album from '../../../components/album.json'

export const metadata: Metadata = { title: 'Hoạt động', description: 'Thư viện ảnh tư vấn hướng nghiệp, hợp tác nhà trường và đồng hành cùng sinh viên của V World Group.' }

const schoolAlbums = [
  ['Cao đẳng Bách khoa Việt Nam', album.bachKhoa],
  ['Cao đẳng Công nghệ Hà Nội', album.haNoi],
  ['Cao đẳng Viglacera', album.viglacera],
] as const

export default function Activities() {
  return <>
    <PageIntro title="Hoạt động">Hình ảnh tư vấn tại trường THPT, hợp tác với các trường và đồng hành cùng sinh viên sau nhập học.</PageIntro>
    <section className="wrap section">
      <div className="grid two activity-grid">
        <div><IconBadge name="chat" /><h2>Tư vấn hướng nghiệp</h2><PhotoSlides photos={album.schools} label="Tư vấn tại trường THPT" /></div>
        <div><IconBadge name="school" /><h2>Hợp tác với nhà trường</h2><PhotoSlides photos={album.partners} label="Hợp tác với các trường" /></div>
      </div>
      <div className="subsection"><IconBadge name="study" />
        <h2>Đồng hành cùng sinh viên</h2>
        <div className="grid gallery">
          {schoolAlbums.map(([name, photos]) => <article key={name}>
            <h3>{name}</h3>
            <PhotoSlides photos={photos} label={name} />
          </article>)}
        </div>
      </div>
    </section>
  </>
}

