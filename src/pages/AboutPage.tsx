import PageHero from '../components/PageHero'
import PageContainer from '../components/layout/PageContainer'

function AboutPage() {
  return (
    <>
      <PageHero
        title="เกี่ยวกับครู"
        description="ทำความรู้จักครูเภาและแนวคิดเบื้องหลังพื้นที่เรียนรู้ KDC KRUPAO"
      />
      <main className="subpage-main">
        <PageContainer>
          <section className="teacher-profile" aria-labelledby="teacher-name">
            <div className="teacher-placeholder" aria-label="ตำแหน่งสำหรับรูปครู">
              <span>ค</span>
              <small>รูปครู</small>
            </div>
            <div className="teacher-intro">
              <p className="section-kicker">ผู้สร้างห้องเรียน</p>
              <h2 id="teacher-name">ครูเภา</h2>
              <p>
                ยินดีต้อนรับสู่ KDC KRUPAO พื้นที่เรียนรู้ภาษาไทยที่ตั้งใจทำให้บทเรียน
                เข้าใจง่าย สนุก และเชื่อมโยงกับชีวิตของผู้เรียน
              </p>
              <div className="subject-chips" aria-label="รายวิชาที่สอน">
                <span>ภาษาไทย</span>
                <span>วรรณคดีไทย</span>
                <span>การอ่านและการเขียน</span>
              </div>
            </div>
          </section>

          <div className="about-grid">
            <section>
              <span className="about-symbol" aria-hidden="true">K</span>
              <h2>แนวคิดของ KDC KRUPAO</h2>
              <p>
                ห้องเรียนดิจิทัลควรเป็นพื้นที่ที่ผู้เรียนรู้สึกสบายใจ กล้าลอง และค้นพบ
                วิธีเรียนรู้ที่เหมาะกับตนเอง ผ่านเนื้อหาที่ชัดเจนและกิจกรรมที่มีความหมาย
              </p>
            </section>
            <section>
              <span className="about-symbol" aria-hidden="true">D</span>
              <h2>เป้าหมายของ Digital Classroom</h2>
              <p>
                รวบรวมบทเรียน สื่อ และใบงานให้เข้าถึงได้ง่าย ส่งเสริมการเรียนรู้ต่อเนื่อง
                ทั้งในห้องเรียนและนอกเวลาเรียน
              </p>
            </section>
            <section className="contact-panel">
              <span className="about-symbol" aria-hidden="true">ต</span>
              <h2>ช่องทางติดต่อ</h2>
              <p>ข้อมูลติดต่อจะเพิ่มเมื่อพร้อมใช้งาน</p>
              <dl>
                <div><dt>อีเมล</dt><dd>รอเพิ่มข้อมูล</dd></div>
                <div><dt>ห้องพักครู</dt><dd>รอเพิ่มข้อมูล</dd></div>
              </dl>
            </section>
          </div>
        </PageContainer>
      </main>
    </>
  )
}

export default AboutPage
