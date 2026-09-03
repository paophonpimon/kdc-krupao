import { Link, useParams } from 'react-router-dom'
import PageContainer from '../components/layout/PageContainer'
import { classrooms } from '../data/classrooms'

type DetailListProps = {
  title: string
  eyebrow: string
  items: string[]
  tone: string
}

function DetailList({ title, eyebrow, items, tone }: DetailListProps) {
  return (
    <section className={`detail-panel ${tone}`}>
      <span className="detail-panel-symbol" aria-hidden="true">{eyebrow}</span>
      <div>
        <h2>{title}</h2>
        <ul>
          {items.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="placeholder-note">ข้อมูลตัวอย่าง — เนื้อหาจริงจะเพิ่มในภายหลัง</p>
      </div>
    </section>
  )
}

function ClassroomDetailPage() {
  const { id } = useParams()
  const classroom = classrooms.find((item) => item.id === id)

  if (!classroom) {
    return (
      <main className="standalone-main">
        <PageContainer>
          <div className="not-found-card">
            <span className="not-found-code">ไม่พบห้องเรียน</span>
            <h1>ห้องเรียนนี้ไม่มีอยู่ในข้อมูลตัวอย่าง</h1>
            <p>ลิงก์อาจไม่ถูกต้อง หรือห้องเรียนอาจถูกย้ายไปแล้ว</p>
            <Link className="primary-button" to="/classrooms">กลับไปหน้าห้องเรียน</Link>
          </div>
        </PageContainer>
      </main>
    )
  }

  return (
    <main className="classroom-detail-main">
      <PageContainer>
        <Link className="back-link" to="/classrooms">
          <span aria-hidden="true">‹</span> กลับไปหน้าห้องเรียน
        </Link>

        <section className={`classroom-detail-hero ${classroom.accent}`}>
          <div className="detail-hero-symbol" aria-hidden="true">{classroom.symbol}</div>
          <div className="detail-hero-copy">
            <span>{classroom.category}</span>
            <h1>{classroom.title}</h1>
            <p>{classroom.description}</p>
            <div className="detail-meta">
              <span><strong>{classroom.code}</strong> รหัสวิชา</span>
              <span><strong>{classroom.room}</strong> ห้องเรียน</span>
              <span><strong>{classroom.students}</strong> ผู้เรียน</span>
            </div>
          </div>
        </section>

        <div className="detail-grid">
          <DetailList title="บทเรียนในห้องนี้" eyebrow="บ" items={classroom.lessonTitles} tone="lesson" />
          <DetailList title="สื่อและกิจกรรม" eyebrow="ส" items={classroom.mediaTitles} tone="media" />
          <DetailList title="ไฟล์ดาวน์โหลด" eyebrow="ค" items={classroom.downloadTitles} tone="download" />
        </div>
      </PageContainer>
    </main>
  )
}

export default ClassroomDetailPage
