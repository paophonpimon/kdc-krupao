import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SubpageHero } from '../components/bento/SubpageHero'
import { PageExtraBlocks } from '../components/editor/PageExtraBlocks'
import { classrooms } from '../data/classrooms'
import { lessonLevels, lessons, lessonSubjects } from '../data/lessons'

function LessonsPage({ hideExtraBlocks = false }: { hideExtraBlocks?: boolean }) {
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

  const resolveClassroomLink = (subjectName: string) => {
    const match = classrooms.find((c) => c.title === subjectName)
    return match ? `/classrooms/${match.id}` : '/classrooms'
  }

  return (
    <main className="sub-bento-page">
      <SubpageHero
        eyebrow="📚 คลังบทเรียนออนไลน์ • ภาษาไทย"
        title="บทเรียน & กิจกรรม"
        description="ทบทวนเนื้อหาหลักภาษา วรรณคดี การอ่าน และการเขียน เลือกเรียนตามรายวิชาหรือระดับชั้นที่ต้องการ"
        bgImage="/assets/images/banner-classrooms.png"
        stats={[
          { value: lessons.length, label: 'บทเรียน' },
          { value: lessonSubjects.length - 1, label: 'รายวิชา' },
        ]}
      />

      <section className="bento-card sub-bento-toolbar anim-rise anim-d2" aria-label="ตัวกรองบทเรียน">
        <div className="sub-search-field">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
            <circle cx="11" cy="11" r="7" />
            <line x1="20" y1="20" x2="16.2" y2="16.2" />
          </svg>
          <input
            type="search"
            placeholder="ค้นหาชื่อหรือเนื้อหาบทเรียน..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="sub-select-group">
          <select
            aria-label="รายวิชา"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
          >
            {lessonSubjects.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <select
            aria-label="ระดับชั้น"
            value={level}
            onChange={(event) => setLevel(event.target.value)}
          >
            {lessonLevels.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <span className="sub-count-badge">{filteredLessons.length} บทเรียน</span>
        </div>
      </section>

      {filteredLessons.length > 0 ? (
        <section className="sub-lessons-grid" aria-label="รายการบทเรียน">
          {filteredLessons.map((lesson, idx) => (
            <Link
              to={resolveClassroomLink(lesson.subject)}
              className={`bento-card bento-course-card course-card-rich anim-rise ${lesson.accent}`}
              style={{ animationDelay: `${140 + idx * 55}ms` }}
              key={lesson.id}
            >
              <div className="course-rich-banner">
                <div className="course-rich-banner-top">
                  <span className="course-rich-cat">{lesson.subject}</span>
                  <span className="course-rich-code">{lesson.level.replace('มัธยมศึกษาปีที่ ', 'ม.')}</span>
                </div>
                <div className="course-rich-title-row">
                  <span className="course-rich-symbol" aria-hidden="true">
                    {lesson.symbol}
                  </span>
                  <h3>{lesson.title}</h3>
                </div>
              </div>
              <div className="course-rich-body">
                <p>{lesson.description}</p>
              </div>
              <div className="bento-course-foot">
                <span>{lesson.level}</span>
                <strong>เปิดดูในห้องเรียน ›</strong>
              </div>
            </Link>
          ))}
        </section>
      ) : (
        <div className="bento-card sub-empty-card">
          <strong>ไม่พบบทเรียนที่ค้นหา</strong>
          <p>ลองเปลี่ยนคำค้นหาหรือตัวกรองรายวิชาแล้วค้นหาอีกครั้ง</p>
        </div>
      )}
      {!hideExtraBlocks && <PageExtraBlocks pageId="builtin_lessons" />}
    </main>
  )
}

export default LessonsPage
