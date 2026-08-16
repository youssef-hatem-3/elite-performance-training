import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider'
import  before  from '@/assets/images/before.png'
import  after  from '@/assets/images/after.png'
export function Results() {
  return (
    <section
      id="results"
      className="bg-background px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            The Proof Is In The{' '}
            <span className="text-primary">
              Process
            </span>
          </h2>

          <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
            Real results from individuals demanding the highest level of
            performance. Slide to witness the evolution.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-4xl">
          <BeforeAfterSlider
            beforeImage={before}
            afterImage={after}
          />
        </div>
      </div>
    </section>
  )
}