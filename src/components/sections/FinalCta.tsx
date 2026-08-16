import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { INSTAGRAM_DM_URL } from '@/constants/links'

export function FinalCta() {
  return (
    <section id='StartNow' className="bg-primary px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
        <h2 className="max-w-2xl text-4xl font-bold uppercase leading-tight tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl">
          Commit To
          <br />
          The Standard
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-6 text-primary-foreground/70 sm:text-base">
          Applications are currently open. Spaces are strictly limited to
          ensure uncompromising quality of coaching.
        </p>

        <Button
          asChild
          variant="default"
          className="mt-8 rounded-full bg-background px-8 py-6 font-bold uppercase text-foreground hover:bg-background/90"
        >
          <a
            href={INSTAGRAM_DM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Started Now

            <ArrowRight className="size-4" />
          </a>
        </Button>
      </div>
    </section>
  )
}
