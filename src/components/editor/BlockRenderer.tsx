import type { EditorBlock } from '../../types/editor'
import { CourseGridBlockView } from './blocks/CourseGridBlockView'
import { HeroBlockView } from './blocks/HeroBlockView'
import { MediaBlockView } from './blocks/MediaBlockView'
import { PdfBlockView } from './blocks/PdfBlockView'

type BlockRendererProps = {
  block: EditorBlock
  isEditMode?: boolean
}

export function BlockRenderer({ block, isEditMode }: BlockRendererProps) {
  switch (block.type) {
    case 'hero':
      return <HeroBlockView data={block.data} isEditMode={isEditMode} />
    case 'pdf':
      return <PdfBlockView data={block.data} isEditMode={isEditMode} />
    case 'media':
      return <MediaBlockView data={block.data} isEditMode={isEditMode} />
    case 'courseGrid':
      return <CourseGridBlockView data={block.data} isEditMode={isEditMode} />
    default:
      return (
        <div className="editor-unknown-block">
          <p>บล็อกประเภทที่ไม่รู้จัก</p>
        </div>
      )
  }
}
