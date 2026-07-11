import Link from "next/link"

const columns = [
  {
    title: "Explore",
    links: [
      ["Houses", "/houses"],
      ["Reading", "/reading"],
      ["Guild", "/guild"],
      ["How It Works", "/how-it-works"],
      ["Compare", "/compare"],
      ["FAQ", "/faq"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Pricing", "/pricing"],
      ["Contact", "/contact"],
      ["Blog", "/blog"],
      ["Careers", "/contact"],
    ],
  },
  {
    title: "Ecosystem",
    links: [
      ["wholebody.earth — Products & Pillars", "https://wholebody.earth"],
      ["fate.energy — API Partner", "https://fate.energy"],
    ],
  },
  {
    title: "Account",
    links: [
      ["Sign In", "/account/signin"],
      ["Sign Up", "/account/signin"],
      ["Member Directory", "/account/directory"],
      ["Settings", "/account/settings"],
    ],
  },
] as const

export function SiteFooter() {
  return (
    <footer className="border-t border-mercury bg-carbon px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="font-mono text-xs tracking-widest text-plasma uppercase">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2 font-mono text-xs text-ghost">
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <Link className="transition hover:text-flux" href={href}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-12 text-center font-display text-lg text-halo">
          So It Is Built. So It Holds. So It Is. 🍀
        </p>
        <div className="mt-8 flex items-center justify-center gap-2 font-mono text-xs text-flux">
          <span className="pulse-dot" /> SYSTEM STATUS: ONLINE
        </div>
        <div className="mt-6 border-t border-mercury pt-7 text-center font-mono text-xs leading-6 text-ghost/60">
          <p>
            <Link className="hover:text-flux" href="/legal/privacy">
              Privacy Policy
            </Link>{" "}
            ·{" "}
            <Link className="hover:text-flux" href="/legal/terms">
              Terms
            </Link>{" "}
            · dodeca.life v1.0 · Copyright © 2026 Whole Body Mastery LLC
          </p>
          <p className="mt-2">
            Encrypted. No tracking. No data sale. Protected.
          </p>
        </div>
      </div>
    </footer>
  )
}
