import { useMemo } from 'react'

interface CircularTextCarouselProps {
  items?: string[]
  size?: number
}

export default function CircularTextCarousel({
  items = ['PRINCIPAL', 'INTEREST', 'AMORTIZATION', 'PAYMENT', 'RATE', 'TERM', 'BALANCE', 'EQUITY'],
  size = 280,
}: CircularTextCarouselProps) {
  const itemElements = useMemo(() => {
    const total = items.length
    const angleStep = 360 / total
    const radius = size / 2 - 30

    return items.map((item, index) => {
      const rotation = index * angleStep
      return (
        <div
          key={index}
          className="carousel-item absolute w-full text-center"
          style={{
            transform: `translateY(-50%) rotateX(${rotation}deg) translateZ(${radius}px)`,
          }}
        >
          <span className="text-sm font-medium tracking-[0.2em] text-[#444444] uppercase">
            {item}
          </span>
        </div>
      )
    })
  }, [items, size])

  return (
    <div className="flex items-center justify-center overflow-hidden" style={{ height: size, perspective: 400 }}>
      <div
        className="carousel-ring relative"
        style={{ width: size, height: size, transformStyle: 'preserve-3d' }}
      >
        {itemElements}
      </div>
    </div>
  )
}
