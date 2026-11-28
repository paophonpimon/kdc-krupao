import { FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'

function LoginPage() {
  const [status, setStatus] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('ระบบสมาชิกนักเรียนอยู่ระหว่างพัฒนา — สำหรับครูผู้สอน กรุณาใช้ปุ่ม "เข้าสู่ระบบครู (KDC Studio)" ด้านล่าง')
  }

  return (
    <main className="bento-login-page">
      <div className="bento-fixed-backdrop" aria-hidden="true">
        <img
          src="/assets/images/kdc-hero-background.png"
          alt=""
          className="bento-fixed-backdrop-img"
        />
        <div className="bento-fixed-backdrop-veil" />
      </div>

      <section className="bento-login-card" aria-labelledby="login-title">
        <Link className="bento-brand" to="/" aria-label="กลับหน้าแรก KDC KRUPAO">
          <span className="bento-brand-ring">
            <img
              src="/assets/images/logo-โรงเรียน.png"
              alt="ตราโรงเรียนคิชฌกูฏวิทยา"
              className="bento-brand-logo"
            />
          </span>
          <span className="bento-brand-text">
            <strong>
              KDC <span className="brand-accent">KRUPAO</span>
            </strong>
            <small>คิชฌกูฏวิทยา • Digital Classroom</small>
          </span>
        </Link>

        <div className="bento-login-heading">
          <h1 id="login-title">เข้าสู่ระบบ</h1>
          <p>เข้าสู่พื้นที่การเรียนรู้ KDC KRUPAO Digital Classroom</p>
        </div>

        <form className="bento-login-form" onSubmit={handleSubmit}>
          <label>
            <span>อีเมลหรือรหัสนักเรียน</span>
            <input name="username" type="text" autoComplete="username" placeholder="กรอกอีเมลหรือชื่อผู้ใช้" />
          </label>
          <label>
            <span>รหัสผ่าน</span>
            <input name="password" type="password" autoComplete="current-password" placeholder="กรอกรหัสผ่าน" />
          </label>
          <button type="submit" className="bento-btn-purple login-submit-btn">
            เข้าสู่ระบบนักเรียน ›
          </button>
        </form>

        {status && (
          <p className="bento-login-status" role="status">
            {status}
          </p>
        )}

        <div className="bento-login-divider">
          <span>สำหรับครูผู้สอน</span>
        </div>

        <Link className="bento-teacher-portal-btn" to="/admin/login">
          ✨ เข้าสู่ระบบครู (KDC Studio Editor)
        </Link>

        <Link className="bento-back-home-text" to="/">
          ‹ กลับหน้าแรก
        </Link>
      </section>
    </main>
  )
}

export default LoginPage
