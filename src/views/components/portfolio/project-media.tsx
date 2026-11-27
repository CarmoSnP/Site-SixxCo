import { useEffect, useRef, useState } from 'react'
import type { Project } from '@/app/types/project'

const PALETTE = ['#1c1c1c', '#f4f854', '#ffffff', '#6b6b66']

function SiteMedia({ cover, coverHiRes, alt }: { cover?: string, coverHiRes?: string, alt: string }) {
  return (
    <div className="flex size-full flex-col bg-graphite">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
      </div>
      <div className="relative flex-1 overflow-hidden">
        {cover
          ? (
            <img
              className="size-full object-cover object-top transition-[object-position] duration-[4500ms] ease-in-out group-hover:object-bottom"
              src={cover}
              srcSet={coverHiRes ? `${cover} 1320w, ${coverHiRes} 2640w` : undefined}
              sizes="(min-width: 1024px) 430px, (min-width: 768px) 50vw, 100vw"
              alt={alt}
              loading="lazy"
            />
          )
          : (
            <div className="grid gap-3 p-5 transition-transform duration-[2500ms] ease-in-out group-hover:-translate-y-1/3">
              <span className="h-28 rounded-xl bg-white/6" />
              <span className="h-2.5 w-2/3 rounded-full bg-white/10" />
              <span className="h-2.5 w-1/2 rounded-full bg-white/10" />
              <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map(i => <span key={i} className="h-16 rounded-lg bg-white/6" />)}</div>
              <span className="h-28 rounded-xl bg-white/6" />
            </div>
          )}
      </div>
    </div>
  )
}

function MotionMedia({ cover, video }: { cover?: string, video?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const card = ref.current?.closest('article')
    if (!card) return
    const play = () => void ref.current?.play().catch(() => {})
    const pause = () => ref.current?.pause()
    card.addEventListener('mouseenter', play)
    card.addEventListener('mouseleave', pause)
    return () => {
      card.removeEventListener('mouseenter', play)
      card.removeEventListener('mouseleave', pause)
    }
  }, [])

  return (
    <div className="relative size-full bg-ink">
      {video
        ? (
          <video
            ref={ref}
            className="size-full object-cover"
            src={video}
            poster={cover}
            muted
            loop
            playsInline
            preload="metadata"
            onTimeUpdate={e => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
          />
        )
        : (
          <div className="grid size-full place-items-center">
            <img className="w-1/4 transition-transform duration-1000 ease-spring group-hover:rotate-90" src="/assets/img/mark.webp" alt="" width={1000} height={871} loading="lazy" />
          </div>
        )}
      <div className="absolute inset-x-4 bottom-4 flex items-center gap-3">
        <span className="grid size-8 place-items-center rounded-full bg-yellow">
          <svg className="size-2.5 fill-ink" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1.5v9l8-4.5z" /></svg>
        </span>
        <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/15">
          {video
            ? <span className="absolute inset-0 origin-left rounded-full bg-yellow transition-transform duration-300 ease-linear" style={{ transform: `scaleX(${progress})` }} />
            : <span className="absolute inset-0 origin-left scale-x-0 rounded-full bg-yellow group-hover:animate-[tab-progress_4s_linear_infinite]" />}
        </span>
      </div>
    </div>
  )
}

function DesignMedia({ cover, alt, client, palette = PALETTE }: { cover?: string, alt: string, client: string, palette?: string[] }) {
  return (
    <div className="relative size-full bg-graphite">
      {cover
        ? <img className="size-full object-cover transition-transform duration-700 ease-brand group-hover:scale-[1.03]" src={cover} alt={alt} loading="lazy" />
        : <div className="flex size-full items-end p-6"><span className="heading text-6xl text-white/15">{client}</span></div>}
      <div className="absolute inset-x-4 bottom-4 flex translate-y-[calc(100%+16px)] gap-2 rounded-2xl bg-white p-2 transition-transform duration-500 ease-spring group-hover:translate-y-0">
        {palette.map(color => <span key={color} className="h-8 flex-1 rounded-xl border border-line-dark" style={{ background: color }} />)}
      </div>
    </div>
  )
}

export function ProjectMedia({ project }: { project: Project }) {
  const { category, cover, video, title, client, palette } = project
  const alt = `${title} — ${client}`
  if (category === 'sites') return <SiteMedia cover={cover} coverHiRes={project.coverHiRes} alt={alt} />
  if (category === 'motion') return <MotionMedia cover={cover} video={video} />
  return <DesignMedia cover={cover} alt={alt} client={client} palette={palette} />
}
