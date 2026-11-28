import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SubpageHero } from '../components/bento/SubpageHero'
import { mediaCategories, mediaItems, type MediaCategory } from '../data/media'

const MEDIA_TONES: Record<MediaCategory, { label: string; colorClass: string }> = {
  video: { label: 'วิดีโอ', colorClass: 'tone-red' },
  audio: { label: 'เสียง', colorClass: 'tone-purple' },
  resource: { label: 'สื่อประกอบ', colorClass: 'tone-amber' },
  game: { label: 'เกมและกิจกรรม', colorClass: 'tone-teal' },
}

function MediaPage() {
  const [searchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') ?? 'all'
  const [category, setCategory] = useState(initialCategory)
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState<string | null>(null)

  const filteredMedia = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('th')

    return mediaItems.filter((item) => {
      const matchesCategory = category === 'all' || item.category === category
      const matchesQuery =
        !normalizedQuery ||
        [item.title, item.description, item.subject, item.categoryLabel]
          .join(' ')
          .toLocaleLowerCase('th')
          .includes(normalizedQuery)
      return matchesCategory && matchesQuery
    })
  }, [category, query])

  return (
    <main className="sub-bento-page">
      <SubpageHero
        eyebrow="🎬 สื่อมัลติมีเดีย & นวัตกรรม"
        title="สื่อวิดีโอ & นวัตกรรม"
        description="รวมวิดีโอ YouTube สื่อเสียง สื่อภาพประกอบ และเกมเสริมทักษะเพื่อการเรียนรู้ภาษาไทยที่สนุกยิ่งขึ้น"
        bgImage="/assets/images/banner-media.png"
        stats={[
          { value: mediaItems.length, label: 'สื่อทั้งหมด' },
          { value: mediaCategories.length - 1, label: 'หมวดหมู่' },
        ]}
      />

      <section className="bento-card sub-bento-toolbar" aria-label="ตัวกรองสื่อและนวัตกรรม">
        <div className="sub-search-field">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
            <circle cx="11" cy="11" r="7" />
            <line x1="20" y1="20" x2="16.2" y2="16.2" />
          </svg>
          <input
            type="search"
            placeholder="ค้นหาชื่อสื่อ หัวข้อ หรือรายวิชา..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="sub-pill-tabs" role="tablist" aria-label="กรองตามหมวดหมู่">
          {mediaCategories.map((item) => (
            <button
              key={item.value}
              type="button"
              className={category === item.value ? 'active' : ''}
              onClick={() => setCategory(item.value)}
            >
              {item.label}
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

      {filteredMedia.length > 0 ? (
        <section className="sub-media-grid" aria-label="รายการสื่อและกิจกรรม">
          {filteredMedia.map((item) => {
            const tone = MEDIA_TONES[item.category]
            return (
              <button
                key={item.id}
                type="button"
                className={`bento-card sub-media-card ${tone.colorClass}`}
                onClick={() =>
                  setNotice(
                    `📌 ${item.title} (${item.categoryLabel}) — สามารถเพิ่มลิงก์ YouTube / Canva / Wordwall จริงผ่านหน้า KDC Studio ได้เลย`,
                  )
                }
              >
                <div className="sub-media-top">
                  <span className="sub-media-icon" aria-hidden="true">
                    {item.category === 'video' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                        <rect x="2" y="4" width="20" height="16" rx="4" />
                        <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none" />
                      </svg>
                    )}
                    {item.category === 'audio' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                        <path d="M9 18V5l12-2v13" />
                        <circle cx="6" cy="18" r="3" />
                        <circle cx="18" cy="16" r="3" />
                      </svg>
                    )}
                    {item.category === 'resource' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                        <rect x="3" y="3" width="18" height="18" rx="3" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <polyline points="21 15 16 10 5 21" />
                      </svg>
                    )}
                    {item.category === 'game' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                        <rect x="2" y="6" width="20" height="12" rx="4" />
                        <line x1="6" y1="12" x2="10" y2="12" />
                        <line x1="8" y1="10" x2="8" y2="14" />
                        <circle cx="16.5" cy="11" r="1" fill="currentColor" />
                        <circle cx="18.5" cy="13" r="1" fill="currentColor" />
                      </svg>
                    )}
                  </span>
                  <span className="sub-media-badge">{item.categoryLabel}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="sub-media-foot">
                  <span>{item.subject}</span>
                  <em>เปิดสื่อ ›</em>
                </div>
              </button>
            )
          })}
        </section>
      ) : (
        <div className="bento-card sub-empty-card">
          <strong>ไม่พบสื่อที่ค้นหา</strong>
          <p>ลองเลือกหมวดหมู่อื่นหรือเปลี่ยนคำค้นหา</p>
        </div>
      )}
    </main>
  )
}

export default MediaPage
