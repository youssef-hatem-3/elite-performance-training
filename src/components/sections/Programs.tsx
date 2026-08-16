import { Button } from '@/components/ui/button'
import { INSTAGRAM_DM_URL } from '@/constants/links'

interface Program {
  title: string
  description: string
  features: string[]
  recommended?: boolean
}

const programs: Program[] = [
  {
    title: 'The Foundation',
    description:
      'For those ready to establish unshakeable habits and build strength.',
    features: [
      'Customized Training Plan',
      'Macro & Nutrition Based',
      'Bi-Weekly Check-ins',
    ],
  },
  {
    title: 'The Athlete',
    description:
      'Comprehensive protocol for significant body recomposition and athletic performance.',
    features: [
      'Periodized Performance Program',
      'Precision Nutrition & Timing',
      'Weekly Video Analysis',
      'Direct Messaging Access',
    ],
    recommended: true,
  },
  {
    title: 'The Elite',
    description:
      'Uncompromising, highly tailored protocol for extreme results or competition prep.',
    features: [
      'Bespoke Daily Adjustments',
      'Advanced Supplementation Strategy',
      '24/7 Priority Support',
      'Bloodwork Analysis Integration',
    ],
  },
]

export function Programs() {
  return (
    <section
      id="programs"
      className="bg-background px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        {programs.map((program) => (
          <article
            key={program.title}
            className={`relative flex flex-col rounded-xl border p-6 ${
              program.recommended
                ? 'border-primary bg-surface-high'
                : 'border-border bg-surface'
            }`}
          >
            {program.recommended && (
              <span className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                Most Popular
              </span>
            )}

            <h3 className="text-xl font-bold uppercase text-foreground">
              {program.title}
            </h3>

            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {program.description}
            </p>

            <div className="my-6 h-px bg-border" />

            <ul className="flex flex-1 flex-col gap-3">
              {program.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm text-foreground"
                >
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />

                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              asChild
              className={`mt-8 w-full rounded-full ${
                program.recommended
                  ? 'bg-primary text-primary-foreground hover:bg-primary-hover'
                  : 'bg-surface-high text-foreground hover:bg-surface-highest'
              }`}
            >
              <a
                href={INSTAGRAM_DM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Apply Now
              </a>
            </Button>
          </article>
        ))}
      </div>
    </section>
  )
}
