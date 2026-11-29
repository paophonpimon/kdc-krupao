export type NavigationItem = {
  label: string
  to: string
}

export type QuickMenuItem = {
  title: string
  description: string
  symbol: string
  accent: string
  to: string
}

export const navigationItems: NavigationItem[] = [
  { label: 'หน้าแรก', to: '/' },
  { label: 'ห้องเรียน', to: '/classrooms' },
  { label: 'บทเรียน', to: '/lessons' },
  { label: 'สื่อ & นวัตกรรม', to: '/media' },
  { label: 'คลังดาวน์โหลด', to: '/downloads' },
  { label: 'เกี่ยวกับครู', to: '/about' },
]

export const quickMenuItems: QuickMenuItem[] = [
  {
    title: 'ห้องเรียน',
    description: 'เข้าห้องเรียนของฉัน',
    symbol: 'ห',
    accent: 'violet',
    to: '/classrooms',
  },
  {
    title: 'บทเรียน',
    description: 'เนื้อหาและใบความรู้',
    symbol: 'บ',
    accent: 'indigo',
    to: '/lessons',
  },
  {
    title: 'สื่อมัลติมีเดีย',
    description: 'วิดีโอ เสียง ภาพ',
    symbol: 'ส',
    accent: 'purple',
    to: '/media',
  },
  {
    title: 'เกมและกิจกรรม',
    description: 'เกมสนุก เสริมทักษะ',
    symbol: 'ก',
    accent: 'plum',
    to: '/media?category=game',
  },
  {
    title: 'คลังดาวน์โหลด',
    description: 'เอกสาร แบบฝึกหัด',
    symbol: 'ค',
    accent: 'blue',
    to: '/downloads',
  },
  {
    title: 'ประกาศ',
    description: 'ข่าวสารจากครู',
    symbol: 'ป',
    accent: 'lavender',
    to: '/#announcements',
  },
]
