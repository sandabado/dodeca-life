"use client"

import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { BodyMatrix, ReadingResult } from "@/lib/reading-engine"

const bodyColors: Record<keyof BodyMatrix, string> = {
  emotional: "#00FFC2",
  ethereal: "#B026FF",
  mental: "#FFD700",
  physical: "#88FF44",
  spiritual: "#FF4444",
}

const pillarByElement = {
  Aether: ["Guardian", "guardian"],
  Air: ["Press", "press"],
  Earth: ["Foundation", "foundation"],
  Fire: ["Presence", "presence"],
  Water: ["Studios", "studios"],
} as const

export function StarReadingResult({
  onReset,
  reading,
  readingId,
}: {
  onReset?: () => void
  reading: ReadingResult
  readingId: string | null
}) {
  const [pillar, pillarPath] = pillarByElement[
    reading.element as keyof typeof pillarByElement
  ] ?? ["Guardian", "guardian"]

  return (
    <div className="mx-auto max-w-3xl space-y-7">
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center border-2 border-plasma/50 bg-plasma/10 glow-border-plasma">
          <CheckCircle2 className="h-8 w-8 text-plasma" />
        </div>
        <p className="mb-2 font-mono text-xs tracking-[0.3em] text-plasma uppercase">
          HOUSE CALCULATED
        </p>
        <h2 className="glow-plasma font-display text-4xl font-bold text-bone">
          House {reading.house}: {reading.houseName}
        </h2>
        <p className="mt-2 text-lg text-flux">
          The {reading.archetype} · {reading.element}
        </p>
        {readingId ? (
          <p className="mt-2 font-mono text-xs text-ghost/50">
            Reading ID: {readingId.slice(0, 8)}
          </p>
        ) : null}
      </div>

      <Card className="card-punk hud-frame glow-border-plasma p-8">
        <p className="text-sm leading-7 text-ghost">{reading.summary}</p>
        <div className="mt-6 border-t border-mercury pt-5">
          <p className="font-mono text-xs tracking-[0.2em] text-plasma uppercase">
            Your Pillar
          </p>
          <p className="mt-2 font-display text-2xl text-bone">{pillar}</p>
          <p className="mt-2 text-sm text-ghost">
            This is where your design is made visible in the world.
          </p>
          <a
            className="mt-4 inline-block font-mono text-sm text-flux hover:text-bone"
            href={`https://wholebody.earth/${pillarPath}`}
          >
            Explore {pillar} →
          </a>
        </div>
      </Card>

      <section>
        <h3 className="mb-4 text-center font-mono text-xs tracking-widest text-plasma uppercase">
          DESIGN COORDINATES
        </h3>
        <div className="space-y-3">
          {Object.entries(reading.bodyMatrix).map(([body, percent]) => (
            <div className="flex items-center gap-4" key={body}>
              <span className="w-24 font-mono text-xs text-ghost capitalize sm:w-32">
                {body}
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-none bg-mercury">
                <div
                  className="h-2 rounded-none transition-all duration-700"
                  style={{
                    backgroundColor: bodyColors[body as keyof BodyMatrix],
                    width: `${percent}%`,
                  }}
                />
              </div>
              <span className="w-10 text-right font-mono text-xs text-ghost/70">
                {percent}%
              </span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-ghost/70">
          Primary: {reading.primaryBody} / Secondary: {reading.secondaryBody}
        </p>
      </section>

      <div className="grid gap-4 pt-2 sm:grid-cols-2">
        <Card className="card-punk hud-frame p-6 text-center">
          <h3 className="font-display text-xl text-halo">Explore Your House</h3>
          <p className="mt-3 text-sm text-ghost">
            See your archetype in the full dodecanic system.
          </p>
          <Button className="mt-5" asChild>
            <Link href="/houses">Explore the 12 Houses →</Link>
          </Button>
        </Card>
        <Card className="card-punk hud-frame p-6 text-center">
          <h3 className="font-display text-xl text-plasma">Join the Network</h3>
          <p className="mt-3 text-sm text-ghost">
            Build with people who know their House.
          </p>
          <Button className="mt-5" variant="default" asChild>
            <Link href="/guild">Join the Guild →</Link>
          </Button>
        </Card>
        {onReset ? (
          <Button
            type="button"
            variant="link"
            className="text-ghost sm:col-span-2"
            onClick={onReset}
          >
            Start Another Reading
          </Button>
        ) : null}
      </div>
      <Card className="card-punk hud-frame p-6 text-center">
        <h3 className="font-display text-2xl text-halo">
          House decoded. Enter the network.
        </h3>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-ghost">
          Meet people who share your House and the people whose Houses
          complement yours. One membership. Full access.
        </p>
        <div className="mt-5 grid gap-2 text-left font-mono text-sm text-ghost sm:grid-cols-2">
          <span>✓ Member directory by House</span>
          <span>✓ Monthly gathering</span>
          <span>✓ Voting rights + AMA</span>
          <span>✓ 15% off wholebody.earth</span>
        </div>
        <p className="glow-halo mt-6 font-mono text-xl text-halo">
          $11.11/month · Cancel anytime
        </p>
        <Button className="mt-5" variant="default" asChild>
          <Link href="/guild">Join the Guild →</Link>
        </Button>
      </Card>
    </div>
  )
}
