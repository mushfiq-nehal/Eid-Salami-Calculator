import { useMemo, useRef, useState } from 'react'
import EidCard from './components/EidCard'
import {
  calculateSalami,
  getSalamiMessage,
  validateInput,
  type GenderValue,
  type YearValue,
} from './utils/salami'

interface ResultState {
  name: string
  cgpa: number
  year: YearValue
  gender: GenderValue
  salami: number
  message: string
}

function App() {
  const [name, setName] = useState('')
  const [cgpaText, setCgpaText] = useState('')
  const [yearText, setYearText] = useState('1')
  const [genderText, setGenderText] = useState<GenderValue>('male')
  const [errors, setErrors] = useState<string[]>([])
  const [result, setResult] = useState<ResultState | null>(null)
  const [showCard, setShowCard] = useState(false)
  const [downloadState, setDownloadState] = useState<'idle' | 'busy'>('idle')
  const [copyState, setCopyState] = useState<'idle' | 'done'>('idle')
  const cardRef = useRef<HTMLDivElement | null>(null)
  const exportCardRef = useRef<HTMLDivElement | null>(null)

  const canShare = useMemo(() => typeof navigator !== 'undefined' && 'share' in navigator, [])

  const onGenerateSalami = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationErrors = validateInput(name, cgpaText, yearText, genderText)
    if (validationErrors.length > 0) {
      setErrors(validationErrors)
      setResult(null)
      setShowCard(false)
      return
    }

    const parsedCgpa = Number(cgpaText)
    const parsedYear = Number(yearText) as YearValue
    const parsedGender = genderText as GenderValue
    const salami = calculateSalami({
      cgpa: parsedCgpa,
      year: parsedYear,
      gender: parsedGender,
    })

    setResult({
      name: name.trim(),
      cgpa: parsedCgpa,
      year: parsedYear,
      gender: parsedGender,
      salami,
      message: getSalamiMessage(salami),
    })

    setErrors([])
    setShowCard(false)
    setCopyState('idle')
  }

  const renderCardToCanvas = async (): Promise<HTMLCanvasElement> => {
    const captureTarget = exportCardRef.current ?? cardRef.current

    if (!captureTarget) {
      throw new Error('Card not available.')
    }

    if (typeof document !== 'undefined' && 'fonts' in document) {
      await document.fonts.ready
    }

    const { default: html2canvas } = await import('html2canvas')

    return html2canvas(captureTarget, {
      backgroundColor: '#061633',
      scale: Math.max(2, window.devicePixelRatio * 2),
      useCORS: true,
      logging: false,
      onclone: (doc) => {
        const cards = doc.querySelectorAll('.eid-card')
        cards.forEach((card) => card.classList.add('is-export'))
      },
    })
  }

  const downloadCard = async () => {
    if (!result) {
      return
    }

    try {
      setDownloadState('busy')
      const canvas = await renderCardToCanvas()
      const dataUrl = canvas.toDataURL('image/png')
      const link = document.createElement('a')
      link.href = dataUrl
      link.download = `${result.name.replace(/\s+/g, '-').toLowerCase()}-eid-card.png`
      link.click()
    } catch {
      setErrors(['Could not export the card image. Try again.'])
    } finally {
      setDownloadState('idle')
    }
  }

  const shareCard = async () => {
    if (!result) {
      return
    }

    if (!(navigator && 'share' in navigator)) {
      setErrors(['Native share is not available on this browser. Download the card and share manually.'])
      return
    }

    try {
      setDownloadState('busy')
      const canvas = await renderCardToCanvas()
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))

      if (!blob) {
        throw new Error('Could not create card image file.')
      }

      const file = new File([blob], `${result.name}-eid-card.png`, { type: 'image/png' })
      const shareData: ShareData = {
        title: 'Eid Salami Card',
        text: `${result.name} earned ৳${result.salami}. ${result.message}`,
      }

      if ('canShare' in navigator && navigator.canShare?.({ files: [file] })) {
        shareData.files = [file]
      }

      await navigator.share(shareData)
    } catch {
      setErrors(['Share canceled or not supported with image files. You can still download and share manually.'])
    } finally {
      setDownloadState('idle')
    }
  }

  const copyMessage = async () => {
    if (!result) {
      return
    }

    try {
      await navigator.clipboard.writeText(`${result.name} got ৳${result.salami} salami. ${result.message}`)
      setCopyState('done')
      setTimeout(() => setCopyState('idle'), 1800)
    } catch {
      setErrors(['Could not copy message in this browser.'])
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#061633] text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(245,209,119,.35),transparent_35%),radial-gradient(circle_at_80%_15%,rgba(16,185,129,.24),transparent_30%),radial-gradient(circle_at_50%_95%,rgba(59,130,246,.26),transparent_36%)]" />

      <main className="relative z-10 mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <section className="rounded-3xl border border-white/15 bg-[#0a2248]/75 p-5 shadow-[0_24px_60px_-20px_rgba(2,6,23,.85)] backdrop-blur sm:p-8">
          <p className="font-display text-lg text-amber-200">Eid Salami of JUSTians</p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Eid Salami of JUSTians
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-emerald-100/90 sm:text-base">
            Enter details, calculate salami instantly, and generate a festive card ready to download or share.
          </p>

          <form className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2" onSubmit={onGenerateSalami}>
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-sm font-medium text-emerald-100">Name</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                type="text"
                placeholder="e.g. Sadman"
                className="w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-base text-white placeholder:text-slate-300 focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-300/50"
                maxLength={48}
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-sm font-medium text-emerald-100">CGPA (0.00 to 4.00)</span>
              <input
                value={cgpaText}
                onChange={(event) => setCgpaText(event.target.value)}
                type="number"
                min="0"
                max="4"
                step="0.01"
                inputMode="decimal"
                placeholder="3.67"
                className="w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-base text-white placeholder:text-slate-300 focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-300/50"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-sm font-medium text-emerald-100">Academic Year</span>
              <select
                value={yearText}
                onChange={(event) => setYearText(event.target.value)}
                className="w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-base text-white focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-300/50"
              >
                <option className="text-slate-900" value="1">
                  Year 1
                </option>
                <option className="text-slate-900" value="2">
                  Year 2
                </option>
                <option className="text-slate-900" value="3">
                  Year 3
                </option>
                <option className="text-slate-900" value="4">
                  Year 4
                </option>
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block text-sm font-medium text-emerald-100">Gender</span>
              <select
                value={genderText}
                onChange={(event) => setGenderText(event.target.value as GenderValue)}
                className="w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-base text-white focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-300/50"
              >
                <option className="text-slate-900" value="male">
                  Male
                </option>
                <option className="text-slate-900" value="female">
                  Female
                </option>
              </select>
            </label>

            <button
              type="submit"
              className="mt-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-slate-950 shadow-lg transition hover:brightness-110 sm:col-span-2"
            >
              Generate Salami
            </button>
          </form>

          {errors.length > 0 && (
            <div className="mt-4 rounded-xl border border-rose-300/40 bg-rose-950/40 p-3 text-sm text-rose-100">
              {errors.map((error) => (
                <p key={error}>{error}</p>
              ))}
            </div>
          )}
        </section>

        {result && (
          <section className="mt-6 rounded-3xl border border-white/15 bg-[#0a2248]/80 p-5 shadow-[0_24px_60px_-20px_rgba(2,6,23,.9)] backdrop-blur sm:mt-8 sm:p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-200/85">Result</p>
            <div className="mt-3 grid gap-5 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <p className="text-sm text-emerald-100/85">Salami Amount</p>
                <p className="text-5xl font-black text-[#f5d177] sm:text-6xl">৳{result.salami}</p>
                <p className="mt-2 text-base text-emerald-50">{result.message}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowCard(true)}
                className="rounded-xl border border-amber-300/70 bg-amber-200/10 px-4 py-3 text-sm font-semibold text-amber-100 shadow-md transition hover:bg-amber-200/20"
              >
                Generate Eid Card
              </button>
            </div>

            {showCard && (
              <div className="mt-6 space-y-4">
                <div ref={cardRef}>
                  <EidCard name={result.name} year={result.year} salami={result.salami} />
                </div>

                <div className="pointer-events-none fixed -left-[9999px] top-0 w-[1024px] opacity-100" aria-hidden="true">
                  <div ref={exportCardRef} className="export-capture w-full">
                    <EidCard name={result.name} year={result.year} salami={result.salami} />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={downloadCard}
                    disabled={downloadState === 'busy'}
                    className="rounded-xl bg-gradient-to-r from-amber-300 to-[#f5d177] px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {downloadState === 'busy' ? 'Preparing...' : 'Download Card'}
                  </button>

                  <button
                    type="button"
                    onClick={shareCard}
                    disabled={downloadState === 'busy' || !canShare}
                    className="rounded-xl border border-emerald-300/70 bg-emerald-200/10 px-4 py-2.5 text-sm font-semibold text-emerald-100 transition hover:bg-emerald-200/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    Share Card
                  </button>

                  <button
                    type="button"
                    onClick={copyMessage}
                    className="rounded-xl border border-sky-300/70 bg-sky-200/10 px-4 py-2.5 text-sm font-semibold text-sky-100 transition hover:bg-sky-200/20"
                  >
                    {copyState === 'done' ? 'Message Copied' : 'Copy Message'}
                  </button>
                </div>

                {!canShare && (
                  <p className="text-xs text-slate-300">
                    Native share is unavailable here. Use Download Card, then share manually.
                  </p>
                )}

                <p className="rounded-xl border border-amber-100/25 bg-amber-200/10 px-4 py-3 text-sm font-medium text-amber-100">
                  Comment this card and mention your beloveeed seniors.
                </p>
              </div>
            )}
          </section>
        )}
      </main>

      <footer className="relative z-10 px-4 pb-5 pt-3 sm:px-6">
        <p className="mx-auto max-w-5xl text-center text-sm text-emerald-100/95">developed by JUST Short Stories</p>
      </footer>
    </div>
  )
}

export default App
