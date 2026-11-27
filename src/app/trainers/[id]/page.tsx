import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { trainers, trainerSpriteUrl } from "@/src/data/trainers"
import { TrainerTeams } from "@/src/containers/TrainerTeams/TrainerTeams"

interface PageProps {
  params: { id: string }
}

export function generateStaticParams() {
  return trainers.map((trainer) => ({ id: trainer.id }))
}

export default function Page({ params }: PageProps) {
  const trainer = trainers.find((t) => t.id === params.id)
  if (!trainer) notFound()

  return (
    <div className="max-w-5xl w-full mx-auto my-12 px-4 pb-20 flex flex-col gap-8">
      <div>
        <Link href="/trainers" className="theme-text-muted hover:theme-text text-sm font-bold">
          ← All trainers
        </Link>
        <div className="flex items-center gap-4 mt-4">
          <Image
            src={trainerSpriteUrl(trainer.sprite)}
            alt={trainer.name}
            width={128}
            height={128}
            unoptimized
            priority
            className="[image-rendering:pixelated]"
          />
          <div>
            <span className="text-sm font-bold text-yellow-500 uppercase opacity-60 block">
              {trainer.region} · {trainer.title}
            </span>
            <h1 className="text-4xl font-black theme-text">{trainer.name}</h1>
          </div>
        </div>
      </div>

      <TrainerTeams teams={trainer.teams} />
    </div>
  )
}
