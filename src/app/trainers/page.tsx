import Image from "next/image"
import Link from "next/link"
import { trainers, spriteUrl, trainerSpriteUrl } from "@/src/data/trainers"

export default function Page() {
  return (
    <section className="max-w-5xl w-full mx-auto my-12 px-4 pb-20">
      <div className="flex items-center gap-4 mb-8">
        <h1 className="text-3xl font-black theme-text uppercase tracking-wider">Famous Trainers</h1>
        <div className="flex-1 h-[2px] theme-bg-muted opacity-50 rounded-full" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {trainers.map((trainer) => (
          <Link
            key={trainer.id}
            href={`/trainers/${trainer.id}`}
            className="group theme-bg-elevated p-6 rounded-3xl border border-white/5 hover:border-yellow-500/20 transition-all duration-300"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div>
                <span className="text-sm font-bold text-yellow-500 uppercase opacity-60 mb-1 block">
                  {trainer.region} · {trainer.title}
                </span>
                <h2 className="text-3xl font-black theme-text">{trainer.name}</h2>
              </div>
              <Image
                src={trainerSpriteUrl(trainer.sprite)}
                alt={trainer.name}
                width={80}
                height={80}
                unoptimized
                className="[image-rendering:pixelated] shrink-0 group-hover:scale-110 transition-transform"
              />
            </div>

            <div className="grid grid-cols-6 mb-3">
              {trainer.teams[0].pokemonIds.map((id, index) => (
                <Image key={`${id}-${index}`} src={spriteUrl(id)} alt="" width={64} height={64} className="w-full h-auto" />
              ))}
            </div>

            <p className="text-lg theme-text-muted opacity-80 group-hover:translate-x-2 transition-transform inline-flex items-center gap-2">
              {trainer.teams.length} {trainer.teams.length === 1 ? "team" : "teams"} →
            </p>
          </Link>
        ))}
      </div>
    </section>
  )
}
