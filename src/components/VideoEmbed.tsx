'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Play } from 'lucide-react'

function getYouTubeThumbnail(src: string): string | null {
  const match = src.match(/youtube\.com\/embed\/([A-Za-z0-9_-]{11})/)
  if (match) return `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg`
  return null
}

function getAutoplayUrl(src: string): string {
  const sep = src.includes('?') ? '&' : '?'
  return `${src}${sep}autoplay=1`
}

export default function VideoEmbed({ src, title }: { src: string; title: string }) {
  const [playing, setPlaying] = useState(false)
  const thumbnail = getYouTubeThumbnail(src)

  if (playing) {
    return (
      <iframe
        src={getAutoplayUrl(src)}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 w-full h-full"
        style={{ border: 'none' }}
      />
    )
  }

  return (
    <button
      onClick={() => setPlaying(true)}
      className="absolute inset-0 w-full h-full group cursor-pointer"
      aria-label={`Reproduciraj: ${title}`}
    >
      {thumbnail ? (
        <Image
          src={thumbnail}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      ) : (
        <div className="absolute inset-0" style={{ background: 'var(--bg-dark)' }} />
      )}

      {/* dark overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-60"
        style={{ background: 'rgba(16,10,8,0.35)' }}
      />

      {/* play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{ background: 'rgba(255,255,255,0.92)', boxShadow: '0 4px 24px rgba(0,0,0,0.25)' }}
        >
          <Play size={22} fill="var(--brand-dark)" color="var(--brand-dark)" style={{ marginLeft: 3 }} />
        </div>
      </div>
    </button>
  )
}
