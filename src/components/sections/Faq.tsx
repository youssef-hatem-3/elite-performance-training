import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

interface FaqItem {
  question: string
  answer: string
}

const faqItems: FaqItem[] = [
  {
    question: 'How does online coaching work?',
    answer:
      'Your coaching is fully personalized around your goals, training experience, schedule, nutrition, and progress. Your plan is continuously adjusted based on your results and feedback.',
  },
  {
    question: 'Is this suitable for beginners?',
    answer:
      'Yes. The coaching process is adapted to your current level, whether you are starting from scratch or already have years of training experience.',
  },
  {
    question: 'Do I need to follow a strict diet?',
    answer:
      'No. The nutrition strategy is designed around your lifestyle and goals without relying on extreme or unnecessarily restrictive diets.',
  },
  {
    question: 'How often will my program be updated?',
    answer:
      'Your program is reviewed regularly and adjusted based on your performance, recovery, adherence, and progress.',
  },
]

export function Faq() {
  return (
    <section
      id="faq"
      className="bg-background px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
            Frequently Asked{' '}
            <span className="text-primary">
              Questions
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
            Everything you need to know before starting your coaching journey.
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          className="w-full"
        >
          {faqItems.map((item, index) => (
            <AccordionItem
              key={item.question}
              value={`item-${index}`}
              className="border-border"
            >
              <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:no-underline sm:text-lg">
                {item.question}
              </AccordionTrigger>

              <AccordionContent className="max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
