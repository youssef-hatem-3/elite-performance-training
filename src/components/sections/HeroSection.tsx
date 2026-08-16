import { Button } from '@/components/ui/button'
import { INSTAGRAM_DM_URL } from '@/constants/links'
import seifImage from '@/../public/seif.jpg'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        
        {/* Left Content */}
        <div className="flex flex-col items-start">
          <span className="mb-6 rounded-full border border-border bg-glass px-4 py-2 text-sm font-medium text-primary">
            Premium Coaching
          </span>

          <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Transform Your 
            <br/>
            <span className="text-primary">
              Potential
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            World-class online coaching designed to help you lose fat,
            build muscle, and perform at your highest level without extreme
            diets.
          </p>

          <Button asChild className="mt-8 rounded-full bg-primary px-8 py-6 text-base font-bold text-primary-foreground hover:bg-primary-hover">
            <a
              href={INSTAGRAM_DM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Start Your Journey
            </a>
          </Button>
        </div>

        {/* Right Image */}
        <div className="relative flex items-center justify-center">
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl lg:max-w-lg">
            <img
              src={seifImage}
              alt="Seif Abdelrehim"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </div>
        </div>

      </div>
    </section>
  )
}
