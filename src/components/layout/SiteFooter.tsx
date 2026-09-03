import { Link } from 'react-router-dom'
import { navigationItems } from '../../data/navigation'

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <strong>KDC KRUPAO</strong>
          <span>Digital Classroom</span>
          <p>พื้นที่เรียนรู้ที่รวบรวมบทเรียน สื่อ และกิจกรรมไว้ให้เข้าถึงได้ง่ายทุกที่ทุกเวลา</p>
        </div>
        <nav className="footer-links" aria-label="เมนูลัดส่วนท้าย">
          <strong>เมนูลัด</strong>
          <div>
            {navigationItems.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} KDC KRUPAO</span>
        <span>Digital Classroom</span>
      </div>
    </footer>
  )
}

export default SiteFooter
