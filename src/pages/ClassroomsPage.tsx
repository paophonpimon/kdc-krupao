import { useMemo, useState } from 'react'
import ClassroomCard from '../components/ClassroomCard'
import PageHero from '../components/PageHero'
import PageContainer from '../components/layout/PageContainer'
import {
  classroomCategories,
  classroomLevels,
  classrooms,
} from '../data/classrooms'

function ClassroomsPage() {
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

  return (
    <>
      <PageHero
        title="ห้องเรียน"
        description="เลือกห้องเรียน ค้นหารายวิชา และเข้าถึงบทเรียนของแต่ละระดับชั้นได้จากที่นี่"
      />
      <main className="subpage-main">
        <PageContainer>
          <section className="content-section" aria-labelledby="classrooms-page-title">
            <div className="content-heading">
              <div>
                <p className="section-kicker">ห้องเรียนทั้งหมด</p>
                <h2 id="classrooms-page-title">เรียนรู้ในห้องของคุณ</h2>
              </div>
              <span className="result-count">{filteredClassrooms.length} ห้องเรียน</span>
            </div>

            <div className="filter-toolbar">
              <label className="filter-search">
                <span>ค้นหาห้องเรียน</span>
                <input
                  type="search"
                  placeholder="ค้นหาชื่อวิชา รหัสวิชา หรือห้อง..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>
              <label htmlFor="classroom-level">
                <span>ระดับชั้น</span>
                <select id="classroom-level" value={level} onChange={(event) => setLevel(event.target.value)}>
                  {classroomLevels.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label htmlFor="classroom-category">
                <span>หมวดวิชา</span>
                <select id="classroom-category" value={category} onChange={(event) => setCategory(event.target.value)}>
                  {classroomCategories.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </label>
            </div>

            {filteredClassrooms.length > 0 ? (
              <div className="classroom-grid all-classrooms-grid">
                {filteredClassrooms.map((classroom) => (
                  <ClassroomCard classroom={classroom} key={classroom.id} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <strong>ไม่พบห้องเรียนที่ค้นหา</strong>
                <p>ลองเปลี่ยนคำค้นหาหรือตัวกรองแล้วค้นหาอีกครั้ง</p>
              </div>
            )}
          </section>
        </PageContainer>
      </main>
    </>
  )
}

export default ClassroomsPage
