import { Button } from '@/views/components/ui/button'
import { HeroStage } from './hero-stage'
import { RotatingWord } from './rotating-word'

export function Hero() {
  return (
    <section className="page pt-32 pb-[clamp(64px,8vw,120px)] md:pt-36">
      <div className="mb-14 flex flex-wrap items-center justify-between gap-4 font-mono text-xs tracking-[.08em] text-ash uppercase">
        <span>Estúdio criativo</span>
        <span className="rounded-full border border-line px-4 py-2 text-white">Sites · Design · Motion</span>
        <span className="max-md:hidden">Criar. Animar. Publicar.</span>
      </div>

      <h1 className="heading heading-xl text-center">
        <span className="sr-only">Sua marca em sites, design e motion.</span>
        <span aria-hidden="true">
          Sua marca<br />em <RotatingWord />
        </span>
      </h1>

      <p className="mx-auto mt-10 max-w-xl text-center text-lg leading-relaxed text-ash">
        Do primeiro rascunho ao site no ar. Criamos a presença digital de marcas que querem ser vistas, lembradas e escolhidas.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button to="/portfolio" arrow>Ver portfólio</Button>
        <Button href="#servicos" variant="outline">Conhecer serviços</Button>
      </div>

      <HeroStage />
    </section>
  )
}
