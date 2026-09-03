export type ClassroomAccent = 'pink' | 'blue' | 'orange' | 'green' | 'purple'

export type Classroom = {
  id: string
  title: string
  code: string
  room: string
  level: string
  category: string
  students: number
  symbol: string
  accent: ClassroomAccent
  description: string
  featured?: boolean
  lessonTitles: string[]
  mediaTitles: string[]
  downloadTitles: string[]
}

export const classrooms: Classroom[] = [
  {
    id: 'thai-2-m21102-room-2',
    title: 'ภาษาไทย 2',
    code: 'ท21102',
    room: 'ม.1/2',
    level: 'มัธยมศึกษาปีที่ 1',
    category: 'ภาษาไทย',
    students: 38,
    symbol: 'ท',
    accent: 'pink',
    description:
      'เรียนรู้หลักภาษาไทย การอ่าน การเขียน และการสื่อสารอย่างสร้างสรรค์ ผ่านเนื้อหาที่เข้าใจง่ายและกิจกรรมในชั้นเรียน',
    featured: true,
    lessonTitles: ['การอ่านจับใจความ', 'คำและชนิดของคำ', 'การเขียนเล่าเรื่อง'],
    mediaTitles: ['วิดีโอทบทวนหลักภาษา', 'เกมจับคู่คำศัพท์'],
    downloadTitles: ['ใบงานการอ่านจับใจความ', 'แบบฝึกชนิดของคำ'],
  },
  {
    id: 'thai-2-m21102-room-3',
    title: 'ภาษาไทย 2',
    code: 'ท21102',
    room: 'ม.1/3',
    level: 'มัธยมศึกษาปีที่ 1',
    category: 'ภาษาไทย',
    students: 39,
    symbol: 'ท',
    accent: 'blue',
    description:
      'ห้องเรียนภาษาไทยสำหรับฝึกอ่านอย่างมีวิจารณญาณ เขียนได้ถูกต้อง และใช้ภาษาได้เหมาะสมกับสถานการณ์',
    featured: true,
    lessonTitles: ['การอ่านออกเสียง', 'ประโยคในภาษาไทย', 'การเขียนย่อความ'],
    mediaTitles: ['เสียงอ่านตัวอย่าง', 'กิจกรรมเรียงประโยค'],
    downloadTitles: ['ใบความรู้เรื่องประโยค', 'แบบฝึกการเขียนย่อความ'],
  },
  {
    id: 'thai-literature-m21103',
    title: 'วรรณคดีไทย',
    code: 'ท21103',
    room: 'ม.1/4',
    level: 'มัธยมศึกษาปีที่ 1',
    category: 'วรรณคดี',
    students: 37,
    symbol: 'ว',
    accent: 'orange',
    description:
      'เปิดโลกวรรณคดีไทยผ่านเรื่องราว ตัวละคร คุณค่าทางภาษา และแนวคิดที่เชื่อมโยงกับชีวิตประจำวัน',
    featured: true,
    lessonTitles: ['รู้จักวรรณคดีไทย', 'คุณค่าด้านวรรณศิลป์', 'วิเคราะห์ตัวละคร'],
    mediaTitles: ['เสียงเล่าเรื่องวรรณคดี', 'กิจกรรมแผนผังตัวละคร'],
    downloadTitles: ['ใบงานวิเคราะห์วรรณคดี', 'สรุปคำศัพท์สำคัญ'],
  },
  {
    id: 'local-language-m20204',
    title: 'เรียงร้อยคำท้องถิ่น',
    code: 'ท20204',
    room: 'ม.3/1',
    level: 'มัธยมศึกษาปีที่ 3',
    category: 'ภาษาและวัฒนธรรม',
    students: 40,
    symbol: 'ร',
    accent: 'green',
    description:
      'สำรวจภาษาและวัฒนธรรมท้องถิ่น ฝึกเรียบเรียงเรื่องราว และเห็นคุณค่าของภูมิปัญญาในชุมชน',
    featured: true,
    lessonTitles: ['คำท้องถิ่นน่ารู้', 'เรื่องเล่าจากชุมชน', 'การเขียนเชิงวัฒนธรรม'],
    mediaTitles: ['คลังเสียงคำท้องถิ่น', 'เกมตามหาความหมาย'],
    downloadTitles: ['สมุดบันทึกคำท้องถิ่น', 'ใบงานเรื่องเล่าชุมชน'],
  },
  {
    id: 'reading-m31302',
    title: 'การอ่านเชิงวิเคราะห์',
    code: 'ท31002',
    room: 'ม.3/2',
    level: 'มัธยมศึกษาปีที่ 3',
    category: 'การอ่าน',
    students: 36,
    symbol: 'อ',
    accent: 'purple',
    description:
      'พัฒนาทักษะการคิดและการอ่านเชิงลึก วิเคราะห์สารจากสื่อหลากหลาย และสื่อสารเหตุผลอย่างเป็นระบบ',
    featured: true,
    lessonTitles: ['แยกข้อเท็จจริงและข้อคิดเห็น', 'อ่านเพื่อประเมินค่า', 'การสรุปสารสำคัญ'],
    mediaTitles: ['วิดีโอคิดอย่างมีเหตุผล', 'กิจกรรมวิเคราะห์ข่าว'],
    downloadTitles: ['แบบฝึกอ่านเชิงวิเคราะห์', 'เกณฑ์ประเมินการสรุปความ'],
  },
  {
    id: 'creative-writing-m21201',
    title: 'การเขียนสร้างสรรค์',
    code: 'ท21201',
    room: 'ม.2/1',
    level: 'มัธยมศึกษาปีที่ 2',
    category: 'การเขียน',
    students: 35,
    symbol: 'ข',
    accent: 'blue',
    description:
      'ฝึกถ่ายทอดความคิดและจินตนาการผ่านงานเขียนหลากหลายรูปแบบ ตั้งแต่เรื่องสั้นไปจนถึงบทความสร้างสรรค์',
    lessonTitles: ['สร้างโครงเรื่อง', 'เลือกถ้อยคำให้มีพลัง', 'เขียนเรื่องสั้น'],
    mediaTitles: ['ตัวอย่างงานเขียน', 'กิจกรรมต่อยอดเรื่องราว'],
    downloadTitles: ['แบบร่างโครงเรื่อง', 'แบบประเมินงานเขียน'],
  },
  {
    id: 'communication-m22101',
    title: 'ภาษาเพื่อการสื่อสาร',
    code: 'ท22101',
    room: 'ม.2/3',
    level: 'มัธยมศึกษาปีที่ 2',
    category: 'การสื่อสาร',
    students: 41,
    symbol: 'ส',
    accent: 'pink',
    description:
      'ฝึกใช้ภาษาเพื่อสื่อสารอย่างมั่นใจ เหมาะสม และสร้างสรรค์ ทั้งการพูด การฟัง และการนำเสนอ',
    lessonTitles: ['ฟังอย่างตั้งใจ', 'พูดโน้มน้าวใจ', 'นำเสนออย่างมั่นใจ'],
    mediaTitles: ['เสียงตัวอย่างการพูด', 'กิจกรรมสื่อสารกลุ่ม'],
    downloadTitles: ['ใบงานวางแผนการพูด', 'แบบประเมินการนำเสนอ'],
  },
  {
    id: 'thai-project-m30202',
    title: 'โครงงานภาษาไทย',
    code: 'ท30202',
    room: 'ม.3/4',
    level: 'มัธยมศึกษาปีที่ 3',
    category: 'โครงงาน',
    students: 34,
    symbol: 'ค',
    accent: 'orange',
    description:
      'เรียนรู้กระบวนการทำโครงงานภาษาไทย ตั้งคำถาม ค้นคว้า สร้างชิ้นงาน และนำเสนอผลอย่างเป็นขั้นตอน',
    lessonTitles: ['ตั้งคำถามโครงงาน', 'ค้นคว้าและอ้างอิง', 'นำเสนอผลงาน'],
    mediaTitles: ['ตัวอย่างโครงงาน', 'กิจกรรมวางแผนทีม'],
    downloadTitles: ['แบบเสนอโครงงาน', 'แผนติดตามความก้าวหน้า'],
  },
]

export const featuredClassrooms = classrooms.filter((classroom) => classroom.featured)

export const classroomLevels = ['ทั้งหมด', ...new Set(classrooms.map((item) => item.level))]
export const classroomCategories = ['ทุกหมวดวิชา', ...new Set(classrooms.map((item) => item.category))]
