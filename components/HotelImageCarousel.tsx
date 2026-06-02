'use client'
import { useState } from 'react'
import Image from 'next/image'

interface Props {
  images: string[]
  hotelName: string
}

export default function HotelImageCarousel({ images, hotelName }: Props) {
  const [current, setCurrent] = useState(0)

  if (!images || images.length === 0) return null

  const prev = () => setCurrent(i => (i === 0 ? images.length - 1 : i - 1))
  const next = () => setCurrent(i => (i === images.length - 1 ? 0 : i + 1))

  return (
    <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden group">
      <Image
        src={images[current]}
        alt={`${hotelName} - photo ${current + 1}`}
        fill
        className="object-cover transition-opacity duration-300"
        unoptimized
      />

      {/* Flèches */}
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full w-9 h-9 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            ‹
          </button>
          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full w-9 h-9 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            ›
          </button>
        </>
      )}

      {/* Indicateurs */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              i === current ? 'bg-white w-4' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Compteur */}
      <span className="absolute top-3 right-3 bg-black/40 text-white text-xs px-2 py-1 rounded-full">
        {current + 1} / {images.length}
      </span>
    </div>
  )
}