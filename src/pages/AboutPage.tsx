import { Link } from 'react-router-dom'
import { SubpageHero } from '../components/bento/SubpageHero'
import { PageExtraBlocks } from '../components/editor/PageExtraBlocks'

function AboutPage({ hideExtraBlocks = false }: { hideExtraBlocks?: boolean }) {
  return (
    <main className="sub-bento-page">
      <SubpageHero
        eyebrow="✨ แฟ้มผลงาน & ข้อมูลผู้สอน"
        title="เกี่ยวกับครูเภา"
        description="ทำความรู้จักครูเภา โรงเรียนคิชฌกูฏวิทยา และแนวคิดเบื้องหลังห้องเรียนดิจิทัล KDC KRUPAO"
        bgImage="/assets/images/banner-library.png"
        action={{ label: 'เข้าสู่ห้องเรียน ›', to: '/classrooms' }}
      />

      <section className="bento-card sub-about-profile anim-rise anim-d2" aria-labelledby="teacher-name">
        <div className="about-avatar-card">
          <img
            src="/assets/images/logo-โรงเรียน.png"
            alt="ตราโรงเรียนคิชฌกูฏวิทยา"
            className="about-school-emblem"
          />
          <span className="about-school-label">โรงเรียนคิชฌกูฏวิทยา</span>
        </div>

        <div className="about-profile-copy">
          <span className="sub-about-eyebrow">ครูผู้สอนกลุ่มสาระการเรียนรู้ภาษาไทย</span>
          <h2 id="teacher-name">ครูเภา — นางสาวพรพิมล พูลสวัสดิ์</h2>
          <p>
            ยินดีต้อนรับสู่ KDC KRUPAO พื้นที่เรียนรู้ภาษาไทยออนไลน์และแฟ้มรวมผลงานนวัตกรรมการสอน
            ที่ตั้งใจออกแบบให้บทเรียนเข้าใจง่าย สนุก มีชีวิตชีวา และเชื่อมโยงกับชีวิตจริงของผู้เรียน
          </p>
          <div className="about-chip-row" aria-label="รายวิชาที่สอน">
            <span>ภาษาไทย 1 (ม.1)</span>
            <span>ภาษาไทย 3 (ม.5)</span>
            <span>การป้องกันการทุจริต 1</span>
            <span>หน้าที่พลเมือง 1</span>
            <span>สื่อ &amp; นวัตกรรม</span>
          </div>
        </div>
      </section>

      <section className="sub-about-grid">
        <article className="bento-card sub-about-box accent-purple anim-rise anim-card-1">
          <span className="about-box-icon" aria-hidden="true">K</span>
          <h3>แนวคิดของ KDC KRUPAO</h3>
          <p>
            ห้องเรียนดิจิทัลควรเป็นพื้นที่ที่ผู้เรียนรู้สึกสบายใจ กล้าคิด กล้าทดลอง
            และค้นพบวิธีเรียนรู้ที่เหมาะกับตนเองผ่านสื่อที่ชัดเจนและกิจกรรมที่มีความหมาย
          </p>
        </article>

        <article className="bento-card sub-about-box accent-gold anim-rise anim-card-2">
          <span className="about-box-icon" aria-hidden="true">D</span>
          <h3>เป้าหมายของ Digital Classroom</h3>
          <p>
            รวบรวมบทเรียน วิดีโอ นวัตกรรมการสอน ใบงาน PDF และผลงานกิจกรรมไว้ครบในที่เดียว
            ส่งเสริมการเรียนรู้ต่อเนื่องทั้งในห้องเรียนและนอกเวลาเรียน
          </p>
        </article>

        <article className="bento-card sub-about-box accent-rose anim-rise anim-card-3">
          <span className="about-box-icon" aria-hidden="true">C</span>
          <h3>ช่องทางติดต่อครูผู้สอน</h3>
          <dl className="about-contact-dl">
            <div>
              <dt>โรงเรียน</dt>
              <dd>โรงเรียนคิชฌกูฏวิทยา</dd>
            </div>
            <div>
              <dt>อีเมล</dt>
              <dd>paopornpimon@gmail.com</dd>
            </div>
            <div>
              <dt>ระบบจัดการเว็บ</dt>
              <dd>
                <Link to="/admin/editor" className="about-studio-link">
                  เปิด KDC Studio Editor ›
                </Link>
              </dd>
            </div>
          </dl>
        </article>
      </section>
      {!hideExtraBlocks && <PageExtraBlocks pageId="builtin_about" />}
    </main>
  )
}

export default AboutPage
