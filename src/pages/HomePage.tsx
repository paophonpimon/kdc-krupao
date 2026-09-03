import { Link } from 'react-router-dom'
import ClassroomSection from '../components/ClassroomSection'
import HeroSection from '../components/HeroSection'
import QuickMenu from '../components/QuickMenu'

function HomePage() {
  return (
    <main>
      <HeroSection />
      <QuickMenu />
      <ClassroomSection />
      <section className="announcement-section" id="announcements" aria-labelledby="announcement-title">
        <div className="announcement-card">
          <div>
            <span className="announcement-label">ประกาศ</span>
            <h2 id="announcement-title">ข่าวสารจากครู</h2>
            <p>พื้นที่ประกาศข่าวสารและกำหนดการเรียนกำลังจัดเตรียมข้อมูล</p>
          </div>
          <Link to="/classrooms">ดูห้องเรียนทั้งหมด <span aria-hidden="true">›</span></Link>
        </div>
      </section>
    </main>
  )
}

export default HomePage
