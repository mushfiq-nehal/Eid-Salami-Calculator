import type { YearValue } from '../utils/salami'

interface EidCardProps {
  name: string
  year: YearValue
  salami: number
}

function toOrdinalYear(year: YearValue): string {
  if (year === 1) return '1st year'
  if (year === 2) return '2nd year'
  if (year === 3) return '3rd year'
  return '4th year'
}

function EidCard({ name, year, salami }: EidCardProps) {
  const yearLabel = toOrdinalYear(year)

  return (
    <article className="eid-card relative overflow-hidden rounded-[2rem] border border-amber-100/25 p-6 shadow-[0_24px_80px_-24px_rgba(2,6,23,.95)] sm:p-8">
      <div className="eid-layer-1 pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,#07214a_0%,#0d3a6e_40%,#0b715c_100%)]" />
      <div className="eid-layer-2 pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(255,255,255,.22),transparent_35%),radial-gradient(circle_at_90%_18%,rgba(245,209,119,.35),transparent_35%),radial-gradient(circle_at_72%_92%,rgba(110,231,183,.28),transparent_44%)]" />

      <div className="pointer-events-none absolute -left-16 -top-10 h-24 w-24 rounded-full border-8 border-[#f5d177]/85" />
      <div className="pointer-events-none absolute left-1 top-3 h-2 w-2 rounded-full bg-amber-100/65" />
      <div className="pointer-events-none absolute left-6 top-10 h-1.5 w-1.5 rounded-full bg-amber-100/55" />
      <img
        src="/2c23a8a6fd406f3d3b32efd3d9011cf2.png"
        alt="Eid decoration"
        className="pointer-events-none absolute right-2 top-1 h-32 w-32 object-contain drop-shadow-[0_12px_26px_rgba(0,0,0,.45)] sm:right-3 sm:top-2 sm:h-40 sm:w-40"
      />
      <div className="pointer-events-none absolute bottom-4 right-16 h-2 w-2 rounded-full bg-emerald-100/70" />
      <div className="pointer-events-none absolute bottom-7 right-8 h-1.5 w-1.5 rounded-full bg-emerald-100/60" />

      <div className="pointer-events-none absolute inset-x-8 bottom-5 h-px bg-gradient-to-r from-transparent via-amber-100/70 to-transparent" />

      <div className="eid-content relative z-10 pr-24 sm:pr-32">
        <p className="font-display text-xl tracking-[0.08em] text-[#f7df9f] sm:text-2xl">Eid Mubarak 🌙</p>
        <h3 className="mt-3 text-3xl font-bold tracking-tight text-white drop-shadow sm:text-4xl">{name}</h3>
        <div className="eid-boxes">
          <p className="mt-2 inline-block rounded-full border border-emerald-100/35 bg-white/10 px-3 py-1 text-sm text-emerald-50/95">
            From {yearLabel}
          </p>

          <div className="mt-6 space-y-4">
            <div className="eid-salami-panel rounded-2xl border border-amber-100/35 bg-[linear-gradient(135deg,rgba(255,255,255,.2),rgba(255,255,255,.06))] p-4 backdrop-blur-md sm:p-5">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-emerald-100/85">Eid Salami</p>
                  <p className="eid-salami-value mt-1 text-5xl font-black leading-none sm:text-6xl">৳{salami}</p>
                </div>
                <p className="pb-1 text-xs uppercase tracking-[0.16em] text-amber-100/85">Taka</p>
              </div>
              <p className="mt-2 text-xs text-emerald-100/80">A sweet target for this Eid celebration.</p>
            </div>

            <div className="eid-note-panel space-y-2 rounded-2xl border border-white/25 bg-[#0a2852]/45 p-4 text-emerald-50 shadow-inner sm:p-5">
              <p className="text-base font-semibold leading-snug">You should get ৳{salami} Taka salami from your seniors.</p>
              <p className="text-sm leading-snug text-emerald-100/90">Mention your beloved seniors and collect your Eid treat ✨</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default EidCard
