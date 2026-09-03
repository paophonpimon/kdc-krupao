import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import PageContainer from '../components/layout/PageContainer'
import { lessonLevels, lessons, lessonSubjects } from '../data/lessons'

function LessonsPage() {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [subject, setSubject] = useState('ทุกรายวิชา')
  const [level, setLevel] = useState('ทุกระดับชั้น')

  const filteredLessons = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('th')

    return lessons.filter((lesson) => {
      const matchesQuery =
        !normalizedQuery ||
        [lesson.title, lesson.subject, lesson.description]
          .join(' ')
          .toLocaleLowerCase('th')
          .includes(normalizedQuery)
      const matchesSubject = subject === 'ทุกรายวิชา' || lesson.subject === subject
      const matchesLevel = level === 'ทุกระดับชั้น' || lesson.level === level
      return matchesQuery && matchesSubject && matchesLevel
    })
  }, [level, query, subject])

  return (
    <>
      <PageHero
        title="บทเรียน"
        description="ทบทวนเนื้อหาและเลือกบทเรียนตามรายวิชาหรือระดับชั้นที่ต้องการ"
      />
      <main className="subpage-main">
        <PageContainer>
          <section className="content-section" aria-labelledby="lessons-title">
            <div className="content-heading">
              <div>
                <p className="section-kicker">คลังบทเรียน</p>
                <h2 id="lessons-title">เรียนรู้ทีละเรื่อง</h2>
              </div>
              <span className="result-count">{filteredLessons.length} บทเรียน</span>
            </div>

            <div className="filter-toolbar">
              <label className="filter-search">
                <span>ค้นหาบทเรียน</span>
                <input
                  type="search"
                  placeholder="ค้นหาชื่อหรือเนื้อหาบทเรียน..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>
              <label htmlFor="lesson-subject">
                <span>รายวิชา</span>
                <select id="lesson-subject" value={subject} onChange={(event) => setSubject(event.target.value)}>
                  {lessonSubjects.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label htmlFor="lesson-level">
                <span>ระดับชั้น</span>
                <select id="lesson-level" value={level} onChange={(event) => setLevel(event.target.value)}>
                  {lessonLevels.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
            </div>

            {filteredLessons.length > 0 ? (
              <div className="resource-grid">
                {filteredLessons.map((lesson) => (
                  <article className={`resource-card ${lesson.accent}`} key={lesson.id}>
                    <div className="resource-cover" aria-label="ตำแหน่งสำหรับภาพปกบทเรียน">
                      <span>{lesson.symbol}</span>
                    </div>
                    <div className="resource-content">
                      <div className="resource-tags">
                        <span>{lesson.subject}</span>
                        <span>{lesson.level.replace('มัธยมศึกษาปีที่ ', 'ม.')}</span>
                      </div>
                      <h3>{lesson.title}</h3>
                      <p>{lesson.description}</p>
                      <button type="button" disabled>กำลังจัดทำ</button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <strong>ไม่พบบทเรียนที่ค้นหา</strong>
                <p>ลองเปลี่ยนคำค้นหาหรือตัวกรองแล้วค้นหาอีกครั้ง</p>
              </div>
            )}
          </section>
        </PageContainer>
      </main>
    </>
  )
}

export default LessonsPage
