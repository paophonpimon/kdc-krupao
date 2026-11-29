import { useEffect, useState } from 'react'
import { HomeBentoView } from '../components/bento/HomeBentoView'
import { BlockRenderer } from '../components/editor/BlockRenderer'
import '../components/editor/editor.css'
import { subscribeToHomeLayout } from '../services/pageService'
import {
  getDefaultHomeBentoConfig,
  subscribeToHomeBentoConfig,
  type HomeBentoConfig,
} from '../services/siteConfigService'
import type { EditorBlock } from '../types/editor'

function HomePage() {
  const [homeConfig, setHomeConfig] = useState<HomeBentoConfig>(() => getDefaultHomeBentoConfig())
  const [extraBlocks, setExtraBlocks] = useState<EditorBlock[]>([])

  useEffect(() => {
    const unsubConfig = subscribeToHomeBentoConfig((cfg) => setHomeConfig(cfg))
    const unsubBlocks = subscribeToHomeLayout((blocks) => setExtraBlocks(blocks || []))
    return () => {
      unsubConfig()
      unsubBlocks()
    }
  }, [])

  return (
    <main>
      <HomeBentoView config={homeConfig} isEditMode={false}>
        {extraBlocks.length > 0 && (
          <div className="bento-extra-blocks">
            {extraBlocks.map((block) => (
              <div key={block.id} className="home-block-wrapper">
                <BlockRenderer block={block} isEditMode={false} />
              </div>
            ))}
          </div>
        )}
      </HomeBentoView>
    </main>
  )
}

export default HomePage
