import { useState } from 'react'
import type {
  BlockDataMap,
  BlockType,
  CourseCardItem,
  CourseGridBlockData,
  EditorBlock,
  HeroBlockData,
  MediaBlockData,
  PdfBlockData,
} from '../../types/editor'
import {
  convertGoogleDriveUrl,
  detectMediaType,
  resolveMediaEmbedUrl,
} from '../../utils/embedHelpers'

type BlockSettingsModalProps = {
  block: EditorBlock | null
  isOpen: boolean
  onClose: () => void
  onSave: (blockId: string, updatedData: BlockDataMap[BlockType]) => void
}

export function BlockSettingsModal({
  block,
  isOpen,
  onClose,
  onSave,
}: BlockSettingsModalProps) {
  if (!isOpen || !block) return null

  return (
    <div className="editor-modal-backdrop" onClick={onClose}>
      <div className="editor-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="editor-modal-header">
          <div className="modal-header-info">
            <span className="modal-block-badge">{getBlockTypeName(block.type)}</span>
            <h2>ตั้งค่าข้อมูลบล็อก</h2>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="ปิด">
            ✕
          </button>
        </div>

        <div className="editor-modal-body">
          {block.type === 'hero' && (
            <HeroSettingsForm
              initialData={block.data as HeroBlockData}
              onSave={(data) => {
                onSave(block.id, data)
                onClose()
              }}
              onCancel={onClose}
            />
          )}

          {block.type === 'pdf' && (
            <PdfSettingsForm
              initialData={block.data as PdfBlockData}
              onSave={(data) => {
                onSave(block.id, data)
                onClose()
              }}
              onCancel={onClose}
            />
          )}

          {block.type === 'media' && (
            <MediaSettingsForm
              initialData={block.data as MediaBlockData}
              onSave={(data) => {
                onSave(block.id, data)
                onClose()
              }}
              onCancel={onClose}
            />
          )}

          {block.type === 'courseGrid' && (
            <CourseGridSettingsForm
              initialData={block.data as CourseGridBlockData}
              onSave={(data) => {
                onSave(block.id, data)
                onClose()
              }}
              onCancel={onClose}
            />
          )}
        </div>
      </div>
    </div>
  )
}

function getBlockTypeName(type: BlockType): string {
  switch (type) {
    case 'hero':
      return '✨ Hero Banner'
    case 'pdf':
      return '📄 Google Drive PDF'
    case 'media':
      return '🎬 สื่อวิดีโอ / สไลด์'
    case 'courseGrid':
      return '📚 กริดห้องเรียน'
    default:
      return 'บล็อก'
  }
}

// ----------------- Hero Form -----------------
function HeroSettingsForm({
  initialData,
  onSave,
  onCancel,
}: {
  initialData: HeroBlockData
  onSave: (data: HeroBlockData) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState<HeroBlockData>({ ...initialData })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSave(formData)
      }}
      className="editor-form"
    >
      <div className="form-group">
        <label>ป้ายข้อความย่อย (Subtitle / Badge)</label>
        <input
          type="text"
          value={formData.subtitle}
          onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
          placeholder="เช่น KDC KRUPAO Digital Classroom"
        />
      </div>

      <div className="form-group">
        <label>หัวข้อหลัก (Title)</label>
        <input
          type="text"
          required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="เช่น ห้องเรียนภาษาไทยครูเภา"
        />
      </div>

      <div className="form-group">
        <label>คำอธิบายประกอบ (Description)</label>
        <textarea
          rows={3}
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="ยินดีต้อนรับสู่พื้นที่เรียนรู้ออนไลน์..."
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>ข้อความปุ่มหลัก (CTA 1)</label>
          <input
            type="text"
            value={formData.ctaText}
            onChange={(e) => setFormData({ ...formData, ctaText: e.target.value })}
            placeholder="เช่น เข้าห้องเรียนทั้งหมด"
          />
        </div>
        <div className="form-group">
          <label>ลิงก์ปุ่มหลัก (URL 1)</label>
          <input
            type="text"
            value={formData.ctaLink}
            onChange={(e) => setFormData({ ...formData, ctaLink: e.target.value })}
            placeholder="เช่น /classrooms"
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>ข้อความปุ่มรอง (CTA 2)</label>
          <input
            type="text"
            value={formData.secondaryCtaText || ''}
            onChange={(e) => setFormData({ ...formData, secondaryCtaText: e.target.value })}
            placeholder="เช่น สื่อและกิจกรรม"
          />
        </div>
        <div className="form-group">
          <label>ลิงก์ปุ่มรอง (URL 2)</label>
          <input
            type="text"
            value={formData.secondaryCtaLink || ''}
            onChange={(e) => setFormData({ ...formData, secondaryCtaLink: e.target.value })}
            placeholder="เช่น /media"
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>ภาพพื้นหลัง (Background Image URL - ถ้ามี)</label>
          <input
            type="url"
            value={formData.bgImageUrl || ''}
            onChange={(e) => setFormData({ ...formData, bgImageUrl: e.target.value })}
            placeholder="https://images.unsplash.com/..."
          />
        </div>
        <div className="form-group">
          <label>โทนสีพื้นหลัง (Theme)</label>
          <select
            value={formData.bgTheme || 'purple'}
            onChange={(e) =>
              setFormData({
                ...formData,
                bgTheme: e.target.value as HeroBlockData['bgTheme'],
              })
            }
          >
            <option value="purple">ม่วง KDC (Signature Purple)</option>
            <option value="indigo">น้ำเงินเข้ม (Deep Indigo)</option>
            <option value="sunset">อบอุ่น (Sunset Warm)</option>
            <option value="dark">มืดเข้ม (Dark Elegance)</option>
          </select>
        </div>
      </div>

      <div className="modal-form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel}>
          ยกเลิก
        </button>
        <button type="submit" className="btn-save">
          บันทึกการแก้ไข
        </button>
      </div>
    </form>
  )
}

// ----------------- PDF Form -----------------
function PdfSettingsForm({
  initialData,
  onSave,
  onCancel,
}: {
  initialData: PdfBlockData
  onSave: (data: PdfBlockData) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState<PdfBlockData>({ ...initialData })
  const [rawInput, setRawInput] = useState(initialData.rawUrl)

  const handleUrlChange = (val: string) => {
    setRawInput(val)
    const converted = convertGoogleDriveUrl(val)
    setFormData((prev) => ({
      ...prev,
      rawUrl: val,
      embedUrl: converted,
    }))
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSave(formData)
      }}
      className="editor-form"
    >
      <div className="form-group">
        <label>ชื่อเอกสาร (Title)</label>
        <input
          type="text"
          required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="เช่น ใบงานการอ่านจับใจความ ม.1"
        />
      </div>

      <div className="form-group">
        <label>คำอธิบายเพิ่มเติม (Description)</label>
        <textarea
          rows={2}
          value={formData.description || ''}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="เอกสารประกอบการเรียนสำหรับสัปดาห์ที่ 1..."
        />
      </div>

      <div className="form-group">
        <label>
          ลิงก์แชร์ Google Drive PDF (Sharing Link)
          <span className="label-tip">
            * วางลิงก์ Share จาก Google Drive ได้เลย ระบบจะแปลงเป็น /preview URL ให้อัตโนมัติ
          </span>
        </label>
        <input
          type="text"
          required
          value={rawInput}
          onChange={(e) => handleUrlChange(e.target.value)}
          placeholder="https://drive.google.com/file/d/1BxiMVs0XRA5n.../view?usp=sharing"
        />
      </div>

      {formData.embedUrl && (
        <div className="embed-preview-alert">
          <span className="check-icon">✓</span>
          <div>
            <strong>URL Embed ที่ระบบแปลงให้:</strong>
            <code>{formData.embedUrl}</code>
          </div>
        </div>
      )}

      <div className="form-group">
        <label>ความสูงของหน้าต่างแสดงเอกสาร ({formData.height || 560}px)</label>
        <input
          type="range"
          min="350"
          max="850"
          step="20"
          value={formData.height || 560}
          onChange={(e) => setFormData({ ...formData, height: Number(e.target.value) })}
        />
      </div>

      <div className="modal-form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel}>
          ยกเลิก
        </button>
        <button type="submit" className="btn-save">
          บันทึกการแก้ไข
        </button>
      </div>
    </form>
  )
}

// ----------------- Media Form -----------------
function MediaSettingsForm({
  initialData,
  onSave,
  onCancel,
}: {
  initialData: MediaBlockData
  onSave: (data: MediaBlockData) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState<MediaBlockData>({ ...initialData })
  const [rawInput, setRawInput] = useState(initialData.rawUrl)

  const handleUrlChange = (val: string, type = formData.mediaType) => {
    setRawInput(val)
    const converted = resolveMediaEmbedUrl(val, type)
    setFormData((prev) => ({
      ...prev,
      rawUrl: val,
      embedUrl: converted,
    }))
  }

  const handleTypeChange = (newType: MediaBlockData['mediaType']) => {
    const converted = resolveMediaEmbedUrl(rawInput, newType)
    setFormData((prev) => ({
      ...prev,
      mediaType: newType,
      embedUrl: converted,
    }))
  }

  const detected = detectMediaType(rawInput)

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSave(formData)
      }}
      className="editor-form"
    >
      <div className="form-group">
        <label>ชื่อสื่อหรือหัวข้อบทเรียน (Title)</label>
        <input
          type="text"
          required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="เช่น วิดีโอทบทวนวรรณคดีไทย"
        />
      </div>

      <div className="form-group">
        <label>คำอธิบายประกอบ (Description)</label>
        <textarea
          rows={2}
          value={formData.description || ''}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="สรุปเนื้อหาสำคัญและตัวอย่างประกอบ..."
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>ประเภทสื่อ (Media Type)</label>
          <select
            value={formData.mediaType}
            onChange={(e) => handleTypeChange(e.target.value as MediaBlockData['mediaType'])}
          >
            <option value="auto">ตรวจจับอัตโนมัติ (Auto-detect)</option>
            <option value="youtube">YouTube Video</option>
            <option value="slides">Google Slides Presentation</option>
          </select>
        </div>
        <div className="form-group">
          <label>อัตราส่วนหน้าต่าง (Aspect Ratio)</label>
          <select
            value={formData.aspectRatio || '16/9'}
            onChange={(e) =>
              setFormData({
                ...formData,
                aspectRatio: e.target.value as MediaBlockData['aspectRatio'],
              })
            }
          >
            <option value="16/9">16:9 (แนวนอนมาตรฐาน)</option>
            <option value="4/3">4:3 (สำหรับสไลด์รุ่นเก่า)</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>
          ลิงก์วิดีโอ YouTube หรือ Google Slides
          <span className="label-tip">
            * รองรับ youtube.com/watch, youtu.be, shorts หรือ docs.google.com/presentation
          </span>
        </label>
        <input
          type="text"
          required
          value={rawInput}
          onChange={(e) => handleUrlChange(e.target.value)}
          placeholder="https://www.youtube.com/watch?v=... หรือ https://docs.google.com/presentation/d/..."
        />
      </div>

      {formData.embedUrl && (
        <div className="embed-preview-alert">
          <span className="check-icon">✓</span>
          <div>
            <strong>
              URL Embed ที่ระบบสร้างให้ ({detected === 'slides' ? 'Google Slides' : 'YouTube'}):
            </strong>
            <code>{formData.embedUrl}</code>
          </div>
        </div>
      )}

      <div className="modal-form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel}>
          ยกเลิก
        </button>
        <button type="submit" className="btn-save">
          บันทึกการแก้ไข
        </button>
      </div>
    </form>
  )
}

// ----------------- Course Grid Form -----------------
function CourseGridSettingsForm({
  initialData,
  onSave,
  onCancel,
}: {
  initialData: CourseGridBlockData
  onSave: (data: CourseGridBlockData) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState<CourseGridBlockData>({
    ...initialData,
    courses: initialData.courses.map((c) => ({ ...c })),
  })

  const handleAddCourse = () => {
    const newCourse: CourseCardItem = {
      id: `course-${Date.now()}`,
      title: 'วิชาใหม่',
      code: 'ท2XXXX',
      room: 'ม.1/X',
      students: 35,
      symbol: 'ท',
      accent: 'pink',
      link: '/classrooms',
    }
    setFormData((prev) => ({
      ...prev,
      courses: [...prev.courses, newCourse],
    }))
  }

  const handleUpdateCourse = (index: number, updated: CourseCardItem) => {
    setFormData((prev) => {
      const next = [...prev.courses]
      next[index] = updated
      return { ...prev, courses: next }
    })
  }

  const handleDeleteCourse = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      courses: prev.courses.filter((_, i) => i !== index),
    }))
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSave(formData)
      }}
      className="editor-form"
    >
      <div className="form-row">
        <div className="form-group" style={{ flex: 2 }}>
          <label>หัวข้อของส่วนนี้ (Section Title)</label>
          <input
            type="text"
            required
            value={formData.sectionTitle}
            onChange={(e) => setFormData({ ...formData, sectionTitle: e.target.value })}
            placeholder="เช่น ห้องเรียนยอดนิยม"
          />
        </div>
        <div className="form-group" style={{ flex: 1 }}>
          <label>จำนวนคอลัมน์ (Columns)</label>
          <select
            value={formData.columns || 3}
            onChange={(e) =>
              setFormData({
                ...formData,
                columns: Number(e.target.value) as 2 | 3 | 4,
              })
            }
          >
            <option value={2}>2 คอลัมน์</option>
            <option value={3}>3 คอลัมน์</option>
            <option value={4}>4 คอลัมน์</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>คำอธิบายส่วนหัว (Subtitle)</label>
        <input
          type="text"
          value={formData.sectionSubtitle || ''}
          onChange={(e) => setFormData({ ...formData, sectionSubtitle: e.target.value })}
          placeholder="คำแนะนำสั้น ๆ สำหรับผู้เรียน..."
        />
      </div>

      <div className="form-group">
        <div className="course-list-header">
          <label>รายการการ์ดห้องเรียน ({formData.courses.length} วิชา)</label>
          <button type="button" className="btn-add-item" onClick={handleAddCourse}>
            ➕ เพิ่มห้องเรียน
          </button>
        </div>

        <div className="course-items-editor">
          {formData.courses.map((course, idx) => (
            <div className="course-item-row" key={course.id}>
              <div className="course-item-top">
                <span className="course-item-num">#{idx + 1}</span>
                <input
                  type="text"
                  className="input-course-title"
                  value={course.title}
                  placeholder="ชื่อวิชา"
                  onChange={(e) =>
                    handleUpdateCourse(idx, { ...course, title: e.target.value })
                  }
                />
                <select
                  value={course.accent}
                  onChange={(e) =>
                    handleUpdateCourse(idx, {
                      ...course,
                      accent: e.target.value as CourseCardItem['accent'],
                    })
                  }
                  className="select-accent"
                >
                  <option value="pink">ชมพู</option>
                  <option value="blue">ฟ้า</option>
                  <option value="orange">ส้ม</option>
                  <option value="green">เขียว</option>
                  <option value="purple">ม่วง</option>
                </select>
                <button
                  type="button"
                  className="btn-delete-item"
                  onClick={() => handleDeleteCourse(idx)}
                  title="ลบวิชานี้"
                >
                  🗑
                </button>
              </div>

              <div className="course-item-fields">
                <input
                  type="text"
                  value={course.code}
                  placeholder="รหัสวิชา เช่น ท21102"
                  onChange={(e) =>
                    handleUpdateCourse(idx, { ...course, code: e.target.value })
                  }
                />
                <input
                  type="text"
                  value={course.room}
                  placeholder="ห้องเรียน เช่น ม.1/2"
                  onChange={(e) =>
                    handleUpdateCourse(idx, { ...course, room: e.target.value })
                  }
                />
                <input
                  type="text"
                  value={course.symbol}
                  placeholder="สัญลักษณ์ เช่น ท"
                  maxLength={2}
                  style={{ width: '60px' }}
                  onChange={(e) =>
                    handleUpdateCourse(idx, { ...course, symbol: e.target.value })
                  }
                />
                <input
                  type="number"
                  value={course.students}
                  placeholder="นักเรียน"
                  style={{ width: '90px' }}
                  onChange={(e) =>
                    handleUpdateCourse(idx, {
                      ...course,
                      students: Number(e.target.value) || 0,
                    })
                  }
                />
                <input
                  type="text"
                  value={course.link}
                  placeholder="ลิงก์ เช่น /classrooms/..."
                  onChange={(e) =>
                    handleUpdateCourse(idx, { ...course, link: e.target.value })
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="modal-form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel}>
          ยกเลิก
        </button>
        <button type="submit" className="btn-save">
          บันทึกการแก้ไข
        </button>
      </div>
    </form>
  )
}
