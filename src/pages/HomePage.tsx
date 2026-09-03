import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ClassroomSection from '../components/ClassroomSection'
import { BlockRenderer } from '../components/editor/BlockRenderer'
import '../components/editor/editor.css'
import HeroSection from '../components/HeroSection'
import QuickMenu from '../components/QuickMenu'
import { subscribeToHomeLayout } from '../services/pageService'
import type { EditorBlock } from '../types/editor'

function HomePage() {
  const [dynamicBlocks, setDynamicBlocks] = useState<EditorBlock[] | null>(null)

  useEffect(() => {
    const unsubscribe = subscribeToHomeLayout((blocks) => {
      setDynamicBlocks(blocks)
    })
    return () => unsubscribe()
  }, [])

  return (
    <main>
      {dynamicBlocks && dynamicBlocks.length > 0 ? (
        <div className="dynamic-home-layout">
          {dynamicBlocks.map((block) => (
            <div key={block.id} className="home-block-wrapper">
              <BlockRenderer block={block} isEditMode={false} />
            </div>
          ))}
        </div>
      ) : (
        <>
          <HeroSection />
          <QuickMenu />
          <ClassroomSection />
          <section className="announcement-section" id="announcements" aria-labelledby="announcement-title">
            <div className="announcement-card">
              <div>
                <span className="announcement-label">ประกาศ</span>
                <h2 id="announcement-title">ข่าวสารจากครู</h2>
                <p>พื้นที่ประกาศข่าวสารและกำหนดการเรียนกำลังจัดเตรียมข้อมูล</p>
              </div>
              <Link to="/classrooms">
                ดูห้องเรียนทั้งหมด <span aria-hidden="true">›</span>
              </Link>
            </div>
          </section>
        </>
      )}
    </main>
  )
}

export default HomePage
