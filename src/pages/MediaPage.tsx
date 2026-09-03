import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import PageContainer from '../components/layout/PageContainer'
import { mediaCategories, mediaItems } from '../data/media'

function MediaPage() {
  const [searchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') ?? 'all'
  const [category, setCategory] = useState(initialCategory)
  const [query, setQuery] = useState('')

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
    <>
      <PageHero
        title="สื่อและกิจกรรม"
        description="เลือกชมวิดีโอ ฟังสื่อเสียง ใช้สื่อประกอบ และร่วมสนุกกับกิจกรรมการเรียนรู้"
      />
      <main className="subpage-main">
        <PageContainer>
          <section className="content-section" aria-labelledby="media-title">
            <div className="content-heading">
              <div>
                <p className="section-kicker">สื่อการเรียนรู้</p>
                <h2 id="media-title">เลือกสื่อที่เหมาะกับคุณ</h2>
              </div>
              <span className="result-count">{filteredMedia.length} รายการ</span>
            </div>

            <div className="media-toolbar">
              <label className="filter-search">
                <span>ค้นหาสื่อและกิจกรรม</span>
                <input
                  type="search"
                  placeholder="ค้นหาชื่อสื่อ หัวข้อ หรือรายวิชา..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>
              <div className="category-tabs" aria-label="กรองตามหมวดหมู่">
                {mediaCategories.map((item) => (
                  <button
                    className={category === item.value ? 'active' : ''}
                    key={item.value}
                    type="button"
                    onClick={() => setCategory(item.value)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredMedia.length > 0 ? (
              <div className="media-grid">
                {filteredMedia.map((item) => (
                  <article className={`media-card media-${item.category}`} key={item.id}>
                    <div className="media-placeholder" aria-label={`ตำแหน่งสำหรับภาพ ${item.categoryLabel}`}>
                      <span>{item.symbol}</span>
                    </div>
                    <div>
                      <span className="media-category">{item.categoryLabel}</span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                      <small>{item.subject}</small>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <strong>ไม่พบสื่อที่ค้นหา</strong>
                <p>ลองเลือกหมวดอื่นหรือเปลี่ยนคำค้นหา</p>
              </div>
            )}
          </section>
        </PageContainer>
      </main>
    </>
  )
}

export default MediaPage
