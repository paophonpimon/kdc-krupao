import type { EditorBlock } from '../types/editor'

export const defaultBlocks: EditorBlock[] = [
  {
    id: 'block-hero-1',
    type: 'hero',
    order: 0,
    data: {
      title: 'ห้องเรียนภาษาไทยครูเภา',
      subtitle: 'KDC KRUPAO Digital Classroom',
      description:
        'ยินดีต้อนรับสู่พื้นที่เรียนรู้ภาษาไทยออนไลน์ ทบทวนบทเรียน ค้นคว้าใบความรู้ และร่วมกิจกรรมสร้างสรรค์ได้ทุกที่ทุกเวลา',
      ctaText: 'เข้าห้องเรียนทั้งหมด',
      ctaLink: '/classrooms',
      secondaryCtaText: 'สื่อและกิจกรรม',
      secondaryCtaLink: '/media',
      bgTheme: 'purple',
    },
  },
  {
    id: 'block-coursegrid-1',
    type: 'courseGrid',
    order: 1,
    data: {
      sectionTitle: 'ห้องเรียนยอดนิยมประจำภาคเรียน',
      sectionSubtitle: 'เลือกระดับชั้นเพื่อเข้าสู่ห้องเรียนและดาวน์โหลดเนื้อหา',
      columns: 3,
      courses: [
        {
          id: 'course-1',
          title: 'ภาษาไทย 2',
          code: 'ท21102',
          room: 'ม.1/2',
          students: 38,
          symbol: 'ท',
          accent: 'pink',
          link: '/classrooms/thai-2-m21102-room-2',
        },
        {
          id: 'course-2',
          title: 'วรรณคดีไทย',
          code: 'ท21103',
          room: 'ม.1/4',
          students: 37,
          symbol: 'ว',
          accent: 'orange',
          link: '/classrooms/thai-literature-m21103',
        },
        {
          id: 'course-3',
          title: 'การอ่านเชิงวิเคราะห์',
          code: 'ท31002',
          room: 'ม.3/2',
          students: 36,
          symbol: 'อ',
          accent: 'purple',
          link: '/classrooms/reading-m31302',
        },
      ],
    },
  },
  {
    id: 'block-pdf-1',
    type: 'pdf',
    order: 2,
    data: {
      title: 'ใบความรู้และแบบฝึกหัด: ชนิดของคำในภาษาไทย',
      description: 'เอกสารประกอบการเรียนจาก Google Drive สามารถเปิดอ่านหรือดาวน์โหลดได้โดยตรง',
      rawUrl: 'https://drive.google.com/file/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/view?usp=sharing',
      embedUrl: 'https://drive.google.com/file/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/preview',
      height: 560,
    },
  },
  {
    id: 'block-media-1',
    type: 'media',
    order: 3,
    data: {
      title: 'วิดีโอแนะนำบทเรียน: การอ่านจับใจความใน 5 ขั้นตอน',
      description: 'สื่อการสอนมัลติมีเดียช่วยทบทวนหลักการสรุปใจความสำคัญและข้อคิดของเรื่อง',
      mediaType: 'youtube',
      rawUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
      aspectRatio: '16/9',
    },
  },
]
