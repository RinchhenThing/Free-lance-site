'use client'

import { useState } from 'react'
import { siteConfig } from '@/lib/config'

type HeroPortraitProps = {
  alt: string
  captionName: string
  captionRole: string
  tag: string
  photoAvailable: boolean
}

const cornerBrackets = [
  '-left-2 -top-2 rounded-tl-md border-l-2 border-t-2',
  '-right-2 -top-2 rounded-tr-md border-r-2 border-t-2',
  '-bottom-2 -left-2 rounded-bl-md border-b-2 border-l-2',
  '-bottom-2 -right-2 rounded-br-md border-b-2 border-r-2',
]

export function HeroPortrait({
  alt,
  captionName,
  captionRole,
  tag,
  photoAvailable,
}: HeroPortraitProps) {
  const [photoFailed, setPhotoFailed] = useState(false)
  const showPhoto = photoAvailable && !photoFailed

  return (
    <figure className="relative mx-auto w-full max-w-[300px] sm:max-w-[350px] lg:mr-2 lg:max-w-[400px]">
      {cornerBrackets.map((position) => (
        <span
          key={position}
          aria-hidden="true"
          className={`absolute z-10 h-7 w-7 border-primary ${position}`}
        />
      ))}

      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-card">
        {showPhoto ? (
          // The photo is a local file in /public, so a plain img keeps the setup simple.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={siteConfig.photo}
            alt={alt}
            width={800}
            height={1000}
            fetchPriority="high"
            onError={() => setPhotoFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={alt}
            className="blueprint-grid flex h-full w-full items-center justify-center"
          >
            <span className="font-display text-6xl font-semibold tracking-tight text-primary">
              RT
            </span>
          </div>
        )}

        <span className="absolute left-4 top-4 rounded-md border border-border bg-background/75 px-2 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/85 backdrop-blur-sm">
          {tag}
        </span>

        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/85 to-transparent px-5 pb-5 pt-16">
          <span className="block font-display text-lg font-semibold tracking-tight text-foreground">
            {captionName}
          </span>
          <span className="mt-0.5 block text-sm text-muted-foreground">{captionRole}</span>
        </figcaption>
      </div>
    </figure>
  )
}
