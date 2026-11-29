export interface BentoHeroData {
  schoolBadge: string
  titlePrefix: string
  titleHighlight: string
  subtitle: string
  description: string
  bgImageUrl: string
  primaryCta: { label: string; to: string }
  secondaryCta: { label: string; to: string }
}

export interface BentoProfileData {
  eyebrow: string
  badge: string
  title: string
  description: string
  linkLabel: string
  linkTo: string
}

export interface BentoPillarItem {
  id: string
  icon: string
  accent: 'purple' | 'gold' | 'lavender'
  title: string
  subtitle: string
  to: string
  goldBorder?: boolean
}

export interface BentoSlideItem {
  id: string
  imageUrl: string
  title: string
  caption: string
}

export interface BentoAnnouncementData {
  label: string
  message: string
}

export const defaultBentoHero: BentoHeroData = {
  schoolBadge: '🏫 โรงเรียนคิชฌกูฏวิทยา • KDC',
  titlePrefix: 'KDC ',
  titleHighlight: 'KRUPAO',
  subtitle: 'Digital Classroom & Portfolio',
  description:
    'ห้องเรียนภาษาไทยออนไลน์ของครูเภา รวมสื่อการสอน นวัตกรรม และคลังความรู้ให้เรียนสนุก เข้าใจง่ายได้ทุกที่ทุกเวลา',
  bgImageUrl: '/assets/images/kdc-hero-background.png',
  primaryCta: { label: 'เข้าสู่ห้องเรียน ›', to: '/classrooms' },
  secondaryCta: { label: 'สื่อ & นวัตกรรม', to: '/media' },
}

export const defaultBentoProfile: BentoProfileData = {
  eyebrow: '✨ ห้องเรียนดิจิทัล & ผลงาน',
  badge: 'KDC STUDIO',
  title: 'ห้องเรียนภาษาไทย ครูเภา',
  description:
    'รวมบทเรียนออนไลน์ วิดีโอสรุปเนื้อหา ใบงาน PDF และภาพกิจกรรมโรงเรียนคิชฌกูฏวิทยาครบในหน้าเดียว',
  linkLabel: 'เกี่ยวกับครูเภา',
  linkTo: '/about',
}

export const defaultBentoPillars: BentoPillarItem[] = [
  {
    id: 'pillar-lessons',
    icon: '📚',
    accent: 'lavender',
    title: 'บทเรียน & กิจกรรม',
    subtitle: 'สรุปเนื้อหาและกิจกรรมเสริมทักษะ',
    to: '/lessons',
  },
  {
    id: 'pillar-docs',
    icon: '📄',
    accent: 'gold',
    title: 'คลังเอกสาร PDF',
    subtitle: 'ใบงาน ใบความรู้ อ่านและดาวน์โหลด',
    to: '/downloads',
    goldBorder: true,
  },
  {
    id: 'pillar-media',
    icon: '🎬',
    accent: 'purple',
    title: 'สื่อวิดีโอ & นวัตกรรม',
    subtitle: 'YouTube • เกมการเรียนรู้ • สื่อสร้างสรรค์',
    to: '/media',
  },
]

export const defaultBentoSlides: BentoSlideItem[] = [
  {
    id: 'slide-1',
    imageUrl: '/assets/images/kdc-hero-background2.png',
    title: 'พื้นที่รวมผลงานและสื่อการเรียนดิจิทัล',
    caption: 'รองรับการเพิ่มอัลบั้มภาพกิจกรรม ผลงานนักเรียน และสไลด์นำเสนอได้ต่อเนื่อง',
  },
  {
    id: 'slide-2',
    imageUrl: '/assets/images/kdc-hero-background.png',
    title: 'โลกแห่งวรรณคดีไทยและภาษาสร้างสรรค์',
    caption: 'สื่อการสอนและภาพกิจกรรมประกอบการเรียนรู้ โรงเรียนคิชฌกูฏวิทยา',
  },
]

export const defaultBentoAnnouncement: BentoAnnouncementData = {
  label: '📢 ประกาศจากครูเภา',
  message:
    'ยินดีต้อนรับสู่ KDC KRUPAO โฉมใหม่! นักเรียนสามารถเลือกดูวิดีโอบทเรียนและดาวน์โหลดใบงาน PDF ล่าสุดได้จากกล่องด้านล่างนี้เลย',
}
