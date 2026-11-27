import { Suspense } from "react"
import { TeamBuilder } from "@/src/containers/TeamBuilder/TeamBuilder"

// TeamBuilder reads the share link from the URL (useSearchParams), which needs a Suspense boundary.
export default function Page() {
  return (
    <Suspense>
      <TeamBuilder />
    </Suspense>
  )
}
