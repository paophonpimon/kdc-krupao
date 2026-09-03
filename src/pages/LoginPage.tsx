import { FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'

function LoginPage() {
  const [status, setStatus] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('ระบบเข้าสู่ระบบอยู่ระหว่างการพัฒนา ยังไม่มีการส่งหรือบันทึกข้อมูล')
  }

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <Link className="login-brand" to="/" aria-label="กลับหน้าแรก KDC KRUPAO">
          <span className="brand-mark" aria-hidden="true"><span>K</span></span>
          <span>
            <strong>KDC KRUPAO</strong>
            <small>Digital Classroom</small>
          </span>
        </Link>
        <div className="login-heading">
          <p className="section-kicker">ยินดีต้อนรับ</p>
          <h1 id="login-title">เข้าสู่ระบบ</h1>
          <p>ระบบเข้าสู่ระบบอยู่ระหว่างการพัฒนา</p>
        </div>
        <form onSubmit={handleSubmit}>
          <label>
            <span>อีเมลหรือชื่อผู้ใช้</span>
            <input name="username" type="text" autoComplete="username" placeholder="กรอกอีเมลหรือชื่อผู้ใช้" />
          </label>
          <label>
            <span>รหัสผ่าน</span>
            <input name="password" type="password" autoComplete="current-password" placeholder="กรอกรหัสผ่าน" />
          </label>
          <button type="submit">เข้าสู่ระบบ</button>
        </form>
        {status && <p className="login-status" role="status">{status}</p>}
        <Link className="back-home-link" to="/">กลับหน้าแรก</Link>
      </section>
    </main>
  )
}

export default LoginPage
