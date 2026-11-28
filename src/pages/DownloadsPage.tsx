import { useMemo, useState } from 'react'
import { SubpageHero } from '../components/bento/SubpageHero'
import { downloads, downloadTypes } from '../data/downloads'

function DownloadsPage() {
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

      <section className="bento-card sub-bento-toolbar" aria-label="ตัวกรองไฟล์ดาวน์โหลด">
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
          {filteredDownloads.map((item) => (
            <article className="bento-card sub-download-card" key={item.id}>
              <div className="sub-download-sheet" aria-hidden="true">
                <span className={`sub-file-pill type-${item.fileType.toLowerCase()}`}>
                  {item.fileType}
                </span>
                <div className="sheet-lines">
                  <span className="l1" />
                  <span className="l2" />
                  <span className="l3" />
                </div>
              </div>
              <div className="sub-download-body">
                <span className="sub-download-cat">{item.category}</span>
                <h3>{item.title}</h3>
                <p>
                  {item.size} • อัปเดต {item.date}
                </p>
              </div>
              <button
                type="button"
                className="sub-download-btn"
                onClick={() =>
                  setNotice(
                    `📄 ${item.title} (${item.fileType}) — แนบลิงก์ไฟล์ Google Drive จริงได้ทันทีผ่านหน้า KDC Studio`,
                  )
                }
              >
                เปิดดู / ดาวน์โหลด
              </button>
            </article>
          ))}
        </section>
      ) : (
        <div className="bento-card sub-empty-card">
          <strong>ไม่พบไฟล์ที่ค้นหา</strong>
          <p>ลองเลือกประเภทไฟล์อื่นหรือเปลี่ยนคำค้นหา</p>
        </div>
      )}
    </main>
  )
}

export default DownloadsPage
