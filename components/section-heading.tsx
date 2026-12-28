import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  id: string
  title: string
  intro?: string
  className?: string
}

export function SectionHeading({ id, title, intro, className }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-2xl', className)}>
      <span aria-hidden="true" className="mb-4 block h-px w-8 bg-primary" />
      <h2
        id={id}
        className="font-display text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl"
      >
        {title}
      </h2>
      {intro ? (
        <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          {intro}
        </p>
      ) : null}
    </div>
  )
}
