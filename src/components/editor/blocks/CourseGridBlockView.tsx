import { Link } from 'react-router-dom'
import type { CourseGridBlockData } from '../../../types/editor'

type CourseGridBlockViewProps = {
  data: CourseGridBlockData
  isEditMode?: boolean
}

export function CourseGridBlockView({ data }: CourseGridBlockViewProps) {
  const columnsClass = `grid-cols-${data.columns || 3}`

  return (
    <section className="editor-coursegrid-block">
      <div className="editor-block-header-text">
        <h2 className="editor-block-title">{data.sectionTitle || 'ห้องเรียนของฉัน'}</h2>
        {data.sectionSubtitle && <p className="editor-block-desc">{data.sectionSubtitle}</p>}
      </div>

      {data.courses && data.courses.length > 0 ? (
        <div className={`editor-course-grid ${columnsClass}`}>
          {data.courses.map((course) => (
            <article className={`classroom-card ${course.accent || 'pink'}`} key={course.id}>
              <div className="classroom-cover">
                <div className="cover-placeholder" aria-label="ตำแหน่งสำหรับรูปปกห้องเรียน">
                  <span>{course.symbol || 'ท'}</span>
                </div>
                <div className="classroom-details">
                  <h3>{course.title}</h3>
                  <p>{course.code}</p>
                  <span>{course.room}</span>
                </div>
              </div>
              <div className="classroom-footer">
                <span>นักเรียน {course.students || 0} คน</span>
                <Link to={course.link || '/classrooms'}>
                  เข้าห้องเรียน <span aria-hidden="true">›</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="editor-empty-placeholder">
          <span className="placeholder-icon">📚</span>
          <h3>ยังไม่มีรายวิชาในกล่องนี้</h3>
          <p>กดปุ่ม <strong>⚙ ตั้งค่า</strong> เพื่อเพิ่มการ์ดห้องเรียนใหม่</p>
        </div>
      )}
    </section>
  )
}
