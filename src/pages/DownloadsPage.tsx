import { useMemo, useState } from 'react'
import PageHero from '../components/PageHero'
import PageContainer from '../components/layout/PageContainer'
import { downloads, downloadTypes } from '../data/downloads'

function DownloadsPage() {
  const [query, setQuery] = useState('')
  const [fileType, setFileType] = useState('ทุกประเภท')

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
    <>
      <PageHero
        title="คลังดาวน์โหลด"
        description="ค้นหาใบงาน ใบความรู้ และสื่อประกอบการเรียนได้อย่างเป็นหมวดหมู่"
      />
      <main className="subpage-main">
        <PageContainer>
          <section className="content-section" aria-labelledby="downloads-title">
            <div className="content-heading">
              <div>
                <p className="section-kicker">เอกสารการเรียน</p>
                <h2 id="downloads-title">ไฟล์สำหรับดาวน์โหลด</h2>
              </div>
              <span className="result-count">{filteredDownloads.length} ไฟล์</span>
            </div>

            <div className="filter-toolbar download-toolbar">
              <label className="filter-search">
                <span>ค้นหาไฟล์</span>
                <input
                  type="search"
                  placeholder="ค้นหาชื่อไฟล์หรือหมวด..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>
              <label htmlFor="download-file-type">
                <span>ประเภทไฟล์</span>
                <select id="download-file-type" value={fileType} onChange={(event) => setFileType(event.target.value)}>
                  {downloadTypes.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
            </div>

            {filteredDownloads.length > 0 ? (
              <div className="download-list">
                {filteredDownloads.map((item) => (
                  <article className="download-card" key={item.id}>
                    <span className={`file-badge file-${item.fileType.toLowerCase()}`}>
                      {item.fileType}
                    </span>
                    <div className="download-copy">
                      <span>{item.category}</span>
                      <h3>{item.title}</h3>
                      <p>{item.size} · {item.date}</p>
                    </div>
                    <button type="button" disabled>ยังไม่มีไฟล์</button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <strong>ไม่พบไฟล์ที่ค้นหา</strong>
                <p>ลองเลือกประเภทไฟล์อื่นหรือเปลี่ยนคำค้นหา</p>
              </div>
            )}
          </section>
        </PageContainer>
      </main>
    </>
  )
}

export default DownloadsPage
