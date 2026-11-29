import { useMemo, useState } from 'react'
import { SubpageHero } from '../components/bento/SubpageHero'
import { PageExtraBlocks } from '../components/editor/PageExtraBlocks'
import { downloads, downloadTypes } from '../data/downloads'

function DownloadsPage({ hideExtraBlocks = false }: { hideExtraBlocks?: boolean }) {
  const [query, setQuery] = useState('')
  const [fileType, setFileType] = useState('ทุกประเภท')
  const [notice, setNotice] = useState<string | null>(null)

  const filteredDownloads = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('th')
    return downloads.filter((item) => {
      const matchesType = fileType === 'ทุกประเภท' || item.fileType === fileType
      const matchesQuery =
        !normalizedQuery ||
        [item.title, item.category, item.fileType]
          .join(' ')
          .toLocaleLowerCase('th')
          .includes(normalizedQuery)
      return matchesType && matchesQuery
    })
  }, [fileType, query])

  return (
    <main className="sub-bento-page">
      <SubpageHero
        eyebrow="📄 คลังเอกสาร & ใบงาน • KDC"
        title="คลังดาวน์โหลด"
        description="รวมใบงาน ใบความรู้ สไลด์การสอน และแบบประเมินผล จัดหมวดหมู่ชัดเจนพร้อมเปิดอ่านและดาวน์โหลด"
        bgImage="/assets/images/banner-library.png"
        stats={[
          { value: downloads.length, label: 'เอกสารทั้งหมด' },
          { value: 'PDF / DOCX', label: 'รองรับหลายรูปแบบ' },
        ]}
      />

      <section className="bento-card sub-bento-toolbar anim-rise anim-d2" aria-label="ตัวกรองไฟล์ดาวน์โหลด">
        <div className="sub-search-field">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
            <circle cx="11" cy="11" r="7" />
            <line x1="20" y1="20" x2="16.2" y2="16.2" />
          </svg>
          <input
            type="search"
            placeholder="ค้นหาชื่อไฟล์หรือหมวดหมู่..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="sub-pill-tabs" role="tablist" aria-label="ประเภทไฟล์">
          {downloadTypes.map((type) => (
            <button
              key={type}
              type="button"
              className={fileType === type ? 'active' : ''}
              onClick={() => setFileType(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </section>

      {notice && (
        <div className="bento-sample-toast" role="status">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)} aria-label="ปิด">
            ✕
          </button>
        </div>
      )}

      {filteredDownloads.length > 0 ? (
        <section className="sub-downloads-grid" aria-label="รายการไฟล์ดาวน์โหลด">
          {filteredDownloads.map((item, idx) => {
            const accent =
              item.fileType === 'PDF' ? 'pink' : item.fileType === 'DOCX' ? 'blue' : 'orange'
            return (
              <button
                type="button"
                className={`bento-card bento-course-card course-card-rich course-btn-reset anim-rise ${accent}`}
                style={{ animationDelay: `${140 + idx * 55}ms` }}
                key={item.id}
                onClick={() =>
                  setNotice(
                    `📄 ${item.title} (${item.fileType}) — แนบลิงก์ไฟล์ Google Drive จริงได้ทันทีผ่านหน้า KDC Studio`,
                  )
                }
              >
                <div className="course-rich-banner">
                  <div className="course-rich-banner-top">
                    <span className="course-rich-cat">{item.category}</span>
                    <span className="course-rich-code">{item.fileType}</span>
                  </div>
                  <div className="course-rich-title-row">
                    <span className="course-rich-symbol" aria-hidden="true">
                      📄
                    </span>
                    <h3>{item.title}</h3>
                  </div>
                </div>
                <div className="course-rich-body">
                  <p>
                    ขนาดไฟล์ {item.size} • อัปเดตเมื่อ {item.date}
                  </p>
                </div>
                <div className="bento-course-foot">
                  <span>ไฟล์ {item.fileType}</span>
                  <strong>เปิดดู / ดาวน์โหลด ›</strong>
                </div>
              </button>
            )
          })}
        </section>
      ) : (
        <div className="bento-card sub-empty-card">
          <strong>ไม่พบไฟล์ที่ค้นหา</strong>
          <p>ลองเลือกประเภทไฟล์อื่นหรือเปลี่ยนคำค้นหา</p>
        </div>
      )}
      {!hideExtraBlocks && <PageExtraBlocks pageId="builtin_downloads" />}
    </main>
  )
}

export default DownloadsPage
