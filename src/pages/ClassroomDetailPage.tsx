import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { TypewriterText } from '../components/bento/TypewriterText'
import { classrooms } from '../data/classrooms'
import { getCoursePageContent, type KnowledgeItemType } from '../data/courseUnits'

const TYPE_LABELS: Record<KnowledgeItemType, string> = {
  slide: 'สไลด์',
  video: 'วิดีโอ',
  pdf: 'PDF',
  link: 'ลิงก์',
}

type ActiveTab = string // unit.id or 'plans'
type ResourceFilter = 'all' | 'worksheets' | 'videos' | 'quizzes'

function ClassroomDetailPage() {
  const { id } = useParams()
  const classroom = classrooms.find((item) => item.id === id)
  const content = classroom ? getCoursePageContent(classroom) : null
  const firstUnitId = content?.units[0]?.id || 'plans'

  const [activeTab, setActiveTab] = useState<ActiveTab>(firstUnitId)
  const [resourceFilter, setResourceFilter] = useState<ResourceFilter>('all')
  const [previewNotice, setPreviewNotice] = useState<{ title: string; detail: string } | null>(null)

  // Reset active unit tab & filters cleanly whenever route :id changes
  useEffect(() => {
    setActiveTab(firstUnitId)
    setResourceFilter('all')
    setPreviewNotice(null)
  }, [id, firstUnitId])

  if (!classroom || !content) {
    return (
      <main className="course-studio-page">
        <div className="bento-card bento-course-notfound">
          <span className="bento-new-pill">404</span>
          <h1>ไม่พบห้องเรียนที่ต้องการ</h1>
          <p>ลิงก์อาจไม่ถูกต้อง หรือห้องเรียนอาจถูกย้ายไปแล้ว</p>
          <Link className="bento-btn-purple" to="/classrooms">
            ‹ กลับไปหน้าห้องเรียนทั้งหมด
          </Link>
        </div>
      </main>
    )
  }

  const activeUnit =
    activeTab === 'plans'
      ? null
      : content.units.find((u) => u.id === activeTab) || content.units[0]

  const handleItemClick = (title: string, detail: string, url?: string) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer')
      return
    }
    setPreviewNotice({ title, detail })
  }

  const combinedResources = activeUnit
    ? [
        ...activeUnit.worksheets.map((item) => ({
          ...item,
          group: 'worksheets' as const,
          groupLabel: 'ใบงาน',
          icon: '📄',
          tone: 'blue',
        })),
        ...activeUnit.videos.map((item) => ({
          ...item,
          group: 'videos' as const,
          groupLabel: 'วิดีโอ / แหล่งเรียนรู้',
          icon: '🎬',
          tone: 'purple',
        })),
        ...activeUnit.quizzes.map((item) => ({
          ...item,
          group: 'quizzes' as const,
          groupLabel: 'แบบทดสอบ',
          icon: '📝',
          tone: 'gold',
        })),
      ].filter((item) => resourceFilter === 'all' || item.group === resourceFilter)
    : []

  return (
    <main className="course-studio-page">
      {/* Rich Scenic Subject Banner */}
      <section className={`course-banner anim-rise anim-d1 ${classroom.accent}`}>
        <img
          src="/assets/images/kdc-hero-background.png"
          alt=""
          aria-hidden="true"
          className="course-banner-bg"
        />
        <div className="course-banner-scrim" aria-hidden="true" />
        <div className="course-banner-inner">
          <div className="course-banner-top">
            <Link className="course-back-btn" to="/classrooms">
              ‹ ห้องเรียนทั้งหมด
            </Link>
            <span className="course-level-tag">
              {classroom.code} • {classroom.level}
            </span>
          </div>

          <div className="course-banner-body">
            <div>
              <h1 aria-label={classroom.title}>
                <TypewriterText
                  phrases={[classroom.title]}
                  loop={false}
                  typingSpeed={55}
                  className="sub-hero-typewriter"
                />
              </h1>
              <p>{classroom.description}</p>
            </div>
            <div className="course-banner-stats">
              <div>
                <strong>{content.units.length}</strong>
                <span>หน่วยการเรียนรู้</span>
              </div>
              <div>
                <strong>{classroom.students}</strong>
                <span>ผู้เรียน</span>
              </div>
              <div>
                <strong>{content.teachingPlans.length}</strong>
                <span>เอกสารแผนฯ</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Preview Toast */}
      {previewNotice && (
        <div className="bento-sample-toast" role="status">
          <div>
            <strong>📌 {previewNotice.title}</strong>
            <span> — {previewNotice.detail} (โครงสร้างตัวอย่าง พร้อมแนบลิงก์ Google Drive / YouTube / Forms จริงใน Studio Editor)</span>
          </div>
          <button type="button" onClick={() => setPreviewNotice(null)} aria-label="ปิด">
            ✕
          </button>
        </div>
      )}

      {/* 2-Pane Modern Classroom Workspace */}
      <div className="course-workspace">
        {/* Left Navigation Rail: Units & Teaching Plans */}
        <aside className="course-sidebar anim-rise anim-d2" aria-label="สารบัญหน่วยการเรียนรู้">
          <div className="sidebar-section-label">สารบัญบทเรียน</div>
          <nav className="course-unit-nav">
            {content.units.map((unit) => {
              const isSelected = activeTab === unit.id
              return (
                <button
                  key={unit.id}
                  type="button"
                  className={`unit-nav-item${isSelected ? ' active' : ''}`}
                  onClick={() => {
                    setActiveTab(unit.id)
                    setResourceFilter('all')
                  }}
                >
                  <span className="unit-nav-num">0{unit.unitNumber}</span>
                  <span className="unit-nav-text">
                    <strong>{unit.title}</strong>
                    <small>
                      {unit.knowledgeCards.length} ใบความรู้ •{' '}
                      {unit.worksheets.length + unit.videos.length + unit.quizzes.length} สื่อ
                    </small>
                  </span>
                </button>
              )
            })}

            <div className="sidebar-divider" />

            <button
              type="button"
              className={`unit-nav-item plan-item${activeTab === 'plans' ? ' active' : ''}`}
              onClick={() => setActiveTab('plans')}
            >
              <span className="unit-nav-num gold">📋</span>
              <span className="unit-nav-text">
                <strong>แผนการสอน &amp; คลัง PDF</strong>
                <small>{content.teachingPlans.length} เอกสารประจำวิชา</small>
              </span>
            </button>
          </nav>
        </aside>

        {/* Right Focus Stage: Active Unit OR Teaching Plans */}
        <div key={activeTab} className="course-stage anim-rise anim-d2">
          {activeUnit ? (
            <>
              {/* Active Unit Heading */}
              <div className="stage-header">
                <span className="stage-eyebrow">หน่วยการเรียนรู้ที่ {activeUnit.unitNumber}</span>
                <h2>{activeUnit.title}</h2>
                {activeUnit.summary && <p>{activeUnit.summary}</p>}
              </div>

              {/* Clean Knowledge Cards Row */}
              <section className="stage-section">
                <div className="stage-section-head">
                  <h3>ใบความรู้ &amp; สื่อสรุปเนื้อหา</h3>
                  <span>{activeUnit.knowledgeCards.length} หัวข้อ</span>
                </div>

                <div className="stage-knowledge-row">
                  {activeUnit.knowledgeCards.map((card) => (
                    <button
                      key={card.id}
                      type="button"
                      className={`stage-k-card accent-${card.accent}`}
                      onClick={() =>
                        handleItemClick(
                          card.title,
                          `${TYPE_LABELS[card.type]} • หน่วยที่ ${activeUnit.unitNumber}`,
                          card.url,
                        )
                      }
                    >
                      <div className="stage-k-top">
                        <span className="stage-k-icon" aria-hidden="true">
                          {card.icon}
                        </span>
                        <span className="stage-k-type">{TYPE_LABELS[card.type]}</span>
                      </div>
                      <strong>{card.title}</strong>
                      {card.subtitle && <small>{card.subtitle}</small>}
                    </button>
                  ))}
                </div>
              </section>

              {/* Clean 2-Column Split: Filtered Resource List (Left) + E-Book Feature Card (Right) */}
              <section className="stage-split">
                <div className="stage-resource-panel">
                  <div className="stage-filter-bar" role="tablist" aria-label="กรองประเภทสื่อ">
                    <button
                      type="button"
                      className={resourceFilter === 'all' ? 'active' : ''}
                      onClick={() => setResourceFilter('all')}
                    >
                      ทั้งหมด ({activeUnit.worksheets.length + activeUnit.videos.length + activeUnit.quizzes.length})
                    </button>
                    <button
                      type="button"
                      className={resourceFilter === 'worksheets' ? 'active' : ''}
                      onClick={() => setResourceFilter('worksheets')}
                    >
                      📄 ใบงาน
                    </button>
                    <button
                      type="button"
                      className={resourceFilter === 'videos' ? 'active' : ''}
                      onClick={() => setResourceFilter('videos')}
                    >
                      🎬 วิดีโอ
                    </button>
                    <button
                      type="button"
                      className={resourceFilter === 'quizzes' ? 'active' : ''}
                      onClick={() => setResourceFilter('quizzes')}
                    >
                      📝 แบบทดสอบ
                    </button>
                  </div>

                  <div className="stage-resource-rows">
                    {combinedResources.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="stage-res-row"
                        onClick={() =>
                          handleItemClick(item.label, `${item.groupLabel}${item.meta ? ` • ${item.meta}` : ''}`, item.url)
                        }
                      >
                        <span className={`stage-res-dot ${item.tone}`} aria-hidden="true">
                          {item.icon}
                        </span>
                        <div className="stage-res-copy">
                          <strong>{item.label}</strong>
                          <small>{item.groupLabel}</small>
                        </div>
                        <span className="stage-res-meta">{item.meta || 'เปิด ›'}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Right Highlight: E-Book / Slides Feature Card */}
                <button
                  type="button"
                  className={`stage-ebook-card accent-${activeUnit.textbook.accent}`}
                  onClick={() =>
                    handleItemClick(
                      activeUnit.textbook.title,
                      activeUnit.textbook.subtitle,
                      activeUnit.textbook.url,
                    )
                  }
                >
                  <span className="ebook-pill">{activeUnit.textbook.badge}</span>
                  <div className="ebook-middle">
                    <span className="ebook-emoji" aria-hidden="true">📘</span>
                    <h3>{activeUnit.textbook.title}</h3>
                    <p>{activeUnit.textbook.subtitle}</p>
                  </div>
                  <span className="ebook-action">เปิดอ่านหนังสือ / สไลด์ →</span>
                </button>
              </section>
            </>
          ) : (
            /* Teaching Plans Tab */
            <div className="stage-plans-view">
              <div className="stage-header">
                <span className="stage-eyebrow gold">เอกสารประจำรายวิชา</span>
                <h2>แผนการสอน &amp; คลังเอกสาร PDF</h2>
                <p>ดาวน์โหลดคำอธิบายรายวิชา แผนการจัดการเรียนรู้ และเกณฑ์การประเมินผล</p>
              </div>

              <div className="stage-plans-grid">
                {content.teachingPlans.map((doc) => (
                  <button
                    key={doc.id}
                    type="button"
                    className="bento-plan-card"
                    onClick={() => handleItemClick(doc.title, `${doc.fileType} • ${doc.size}`, doc.url)}
                  >
                    <div className="bento-plan-sheet" aria-hidden="true">
                      <span className="sheet-badge">{doc.fileType}</span>
                      <div className="sheet-lines">
                        <span className="l1" />
                        <span className="l2" />
                        <span className="l3" />
                        <span className="l4" />
                      </div>
                    </div>
                    <div className="bento-plan-info">
                      <strong>{doc.title}</strong>
                      <small>{doc.subtitle}</small>
                      <div className="bento-plan-foot">
                        <span>{doc.size}</span>
                        <em>เปิดดู PDF ›</em>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

export default ClassroomDetailPage
