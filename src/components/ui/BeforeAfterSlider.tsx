import {
  ReactCompareSlider,
  ReactCompareSliderHandle,
  ReactCompareSliderImage,
} from 'react-compare-slider'

import { MoveHorizontal } from 'lucide-react'

interface BeforeAfterSliderProps {
  beforeImage: string
  afterImage: string
  beforeAlt?: string
  afterAlt?: string
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt = 'Before transformation',
  afterAlt = 'After transformation',
}: BeforeAfterSliderProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border">
      <ReactCompareSlider
        defaultPosition={50}
        itemOne={
          <ReactCompareSliderImage
            src={beforeImage}
            alt={beforeAlt}
            className="h-full w-full object-cover"
          />
        }
        itemTwo={
          <ReactCompareSliderImage
            src={afterImage}
            alt={afterAlt}
            className="h-full w-full object-cover"
          />
        }
        handle={
          <ReactCompareSliderHandle
            buttonStyle={{
              backdropFilter: 'none',
              background: 'var(--primary)',
              border: 0,
            }}
            linesStyle={{
              background: 'var(--primary)',
            }}
          >
            <MoveHorizontal className="size-5 text-primary-foreground" />
          </ReactCompareSliderHandle>
        }
        className="aspect-[16/9] w-full"
      />

      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold uppercase text-white">
        Before
      </span>

      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase text-primary-foreground">
        After
      </span>
    </div>
  )
}