export type Lesson = {
  id: string
  title: string
  subject: string
  level: string
  description: string
  symbol: string
  accent: 'pink' | 'blue' | 'orange' | 'green' | 'purple'
}

export const lessons: Lesson[] = [
  {
    id: 'reading-main-idea',
    title: 'อ่านจับใจความอย่างเป็นขั้นตอน',
    subject: 'ภาษาไทย 2',
    level: 'มัธยมศึกษาปีที่ 1',
    description: 'ฝึกค้นหาประเด็นสำคัญและสรุปใจความจากเรื่องที่อ่านอย่างมีระบบ',
    symbol: 'อ',
    accent: 'pink',
  },
  {
    id: 'thai-word-classes',
    title: 'รู้จักชนิดของคำ',
    subject: 'ภาษาไทย 2',
    level: 'มัธยมศึกษาปีที่ 1',
    description: 'ทบทวนหน้าที่ของคำแต่ละชนิดผ่านตัวอย่างและกิจกรรมสั้น ๆ',
    symbol: 'ค',
    accent: 'blue',
  },
  {
    id: 'literary-value',
    title: 'คุณค่าของวรรณคดีไทย',
    subject: 'วรรณคดีไทย',
    level: 'มัธยมศึกษาปีที่ 1',
    description: 'มองเห็นคุณค่าด้านเนื้อหา สังคม และวรรณศิลป์ในวรรณคดี',
    symbol: 'ว',
    accent: 'orange',
  },
  {
    id: 'local-words',
    title: 'คำท้องถิ่นใกล้ตัว',
    subject: 'เรียงร้อยคำท้องถิ่น',
    level: 'มัธยมศึกษาปีที่ 3',
    description: 'เรียนรู้ความหมายและบริบทการใช้คำท้องถิ่นจากเรื่องใกล้ตัว',
    symbol: 'ถ',
    accent: 'green',
  },
  {
    id: 'fact-opinion',
    title: 'ข้อเท็จจริงหรือข้อคิดเห็น',
    subject: 'การอ่านเชิงวิเคราะห์',
    level: 'มัธยมศึกษาปีที่ 3',
    description: 'ฝึกจำแนกข้อมูลและประเมินความน่าเชื่อถือของข้อความ',
    symbol: 'ค',
    accent: 'purple',
  },
  {
    id: 'story-structure',
    title: 'ออกแบบโครงเรื่องให้น่าติดตาม',
    subject: 'การเขียนสร้างสรรค์',
    level: 'มัธยมศึกษาปีที่ 2',
    description: 'สร้างตัวละคร เหตุการณ์ และจุดเปลี่ยนสำหรับงานเขียนของตนเอง',
    symbol: 'ร',
    accent: 'blue',
  },
]

export const lessonSubjects = ['ทุกรายวิชา', ...new Set(lessons.map((item) => item.subject))]
export const lessonLevels = ['ทุกระดับชั้น', ...new Set(lessons.map((item) => item.level))]
