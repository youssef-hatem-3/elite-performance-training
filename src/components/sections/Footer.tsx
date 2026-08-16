interface FooterLink {
  label: string
  href: string
}

const footerLinks: FooterLink[] = [
  {
    label: 'Programs',
    href: '#programs',
  },
  {
    label: 'Results',
    href: '#results',
  },
  {
    label: 'About',
    href: '#about',
  },
  {
    label: 'Pricing',
    href: '#pricing',
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-background px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">

        <div>
          <a
            href="/"
            className="text-xl font-bold tracking-tight text-foreground"
          >
            Seif Abdelrehim
          </a>

          <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
            Science-based coaching for individuals committed to building a
            stronger body and performing at a higher level.
          </p>
        </div>

        <nav>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-border pt-6">
        <p className="text-sm text-muted-foreground">
          © 2026 Seif Abdelrehim. All rights reserved.
        </p>
      </div>
    </footer>
  )
}