import { Link } from 'react-router-dom'
import { navigationItems } from '../../data/navigation'

function SiteFooter() {
  return (
    <div className="bento-footer-wrap">
      <footer className="bento-footer">
        <div className="bento-footer-top">
          <div className="bento-footer-brand">
            <div className="bento-footer-brand-row">
              <img
                src="/assets/images/logo-โรงเรียน.png"
                alt="ตราโรงเรียนคิชฌกูฏวิทยา"
              />
              <div>
                <strong>KDC KRUPAO</strong>
                <span>โรงเรียนคิชฌกูฏวิทยา • Digital Classroom</span>
              </div>
            </div>
            <p>
              พื้นที่รวบรวมผลงานการสอน บทเรียน สื่อวิดีโอ ภาพกิจกรรม และคลังเอกสาร PDF
              ให้เข้าถึงได้ง่ายทุกที่ทุกเวลา
            </p>
          </div>

          <nav className="bento-footer-links" aria-label="เมนูลัดส่วนท้าย">
            {navigationItems.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="bento-footer-bottom">
          <span>© {new Date().getFullYear()} KDC KRUPAO • โรงเรียนคิชฌกูฏวิทยา</span>
          <Link className="bento-footer-studio-link" to="/admin/editor">
            Teacher Studio ✏️
          </Link>
        </div>
      </footer>
    </div>
  )
}

export default SiteFooter
