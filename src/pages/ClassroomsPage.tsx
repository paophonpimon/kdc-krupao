import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { SubpageHero } from '../components/bento/SubpageHero'
import { PageExtraBlocks } from '../components/editor/PageExtraBlocks'
import {
  classroomCategories,
  classroomLevels,
  classrooms,
} from '../data/classrooms'

function ClassroomsPage({ hideExtraBlocks = false }: { hideExtraBlocks?: boolean }) {
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('ทั้งหมด')
  const [category, setCategory] = useState('ทุกหมวดวิชา')

  const filteredClassrooms = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('th')

    return classrooms.filter((classroom) => {
      const matchesQuery =
        !normalizedQuery ||
        [classroom.title, classroom.code, classroom.room, classroom.category]
          .join(' ')
          .toLocaleLowerCase('th')
          .includes(normalizedQuery)
      const matchesLevel = level === 'ทั้งหมด' || classroom.level === level
      const matchesCategory = category === 'ทุกหมวดวิชา' || classroom.category === category
      return matchesQuery && matchesLevel && matchesCategory
    })
  }, [category, level, query])

  const totalStudents = classrooms.reduce((sum, c) => sum + c.students, 0)

  return (
    <main className="sub-bento-page">
      <SubpageHero
        eyebrow="🏫 โรงเรียนคิชฌกูฏวิทยา • ห้องเรียนออนไลน์"
        title="ห้องเรียนทั้งหมด"
        description="เลือกรายวิชาและห้องเรียนของคุณ เพื่อเข้าสู่หน่วยการเรียนรู้ ใบความรู้ ใบงาน และแบบทดสอบ"
        bgImage="/assets/images/banner-classrooms.png"
        stats={[
          { value: classrooms.length, label: 'ห้องเรียน' },
          { value: totalStudents, label: 'ผู้เรียนรวม' },
        ]}
      />

      <section className="bento-card sub-bento-toolbar anim-rise anim-d2" aria-label="ตัวกรองห้องเรียน">
        <div className="sub-search-field">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
            <circle cx="11" cy="11" r="7" />
            <line x1="20" y1="20" x2="16.2" y2="16.2" />
          </svg>
          <input
            type="search"
            placeholder="ค้นหาชื่อวิชา รหัสวิชา หรือห้องเรียน..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="sub-select-group">
          <select
            aria-label="ระดับชั้น"
            value={level}
            onChange={(event) => setLevel(event.target.value)}
          >
            {classroomLevels.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <select
            aria-label="หมวดวิชา"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {classroomCategories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <span className="sub-count-badge">{filteredClassrooms.length} ห้องเรียน</span>
        </div>
      </section>

      {filteredClassrooms.length > 0 ? (
        <section className="sub-classrooms-grid" aria-label="รายการห้องเรียน">
          {filteredClassrooms.map((classroom, idx) => (
            <Link
              key={classroom.id}
              to={`/classrooms/${classroom.id}`}
              className={`bento-card bento-course-card course-card-rich anim-rise ${classroom.accent}`}
              style={{ animationDelay: `${140 + idx * 55}ms` }}
            >
              <div className="course-rich-banner">
                <div className="course-rich-banner-top">
                  <span className="course-rich-cat">{classroom.category}</span>
                  <span className="course-rich-code">{classroom.code}</span>
                </div>
                <div className="course-rich-title-row">
                  <span className="course-rich-symbol" aria-hidden="true">
                    {classroom.symbol}
                  </span>
                  <h3>{classroom.title}</h3>
                </div>
              </div>

              <div className="course-rich-body">
                <p>{classroom.description}</p>
              </div>

              <div className="bento-course-foot">
                <span>{classroom.level}</span>
                <strong>เข้าห้องเรียน ›</strong>
              </div>
            </Link>
          ))}
        </section>
      ) : (
        <div className="bento-card sub-empty-card">
          <strong>ไม่พบห้องเรียนที่ค้นหา</strong>
          <p>ลองเปลี่ยนคำค้นหาหรือตัวกรองระดับชั้นแล้วลองใหม่อีกครั้ง</p>
        </div>
      )}
      {!hideExtraBlocks && <PageExtraBlocks pageId="builtin_classrooms" />}
    </main>
  )
}

export default ClassroomsPage
