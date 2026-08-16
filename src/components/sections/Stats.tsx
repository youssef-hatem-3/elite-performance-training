interface StatItem {
  value: string
  label: string
}

const stats: StatItem[] = [
  {
    value: '500+',
    label: 'Transformations',
  },
  {
    value: '10+',
    label: 'Years Experience',
  },
  {
    value: '98%',
    label: 'Success Rate',
  },
]

export function Stats() {
  return (
    <section className="bg-background py-8 sm:py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-border bg-surface-high p-6 text-center"
          >
            <p className="text-2xl font-bold text-primary sm:text-3xl">
              {stat.value}
            </p>

            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-foreground">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}