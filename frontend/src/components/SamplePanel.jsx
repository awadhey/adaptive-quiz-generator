import { useState } from 'react'
import { motion } from 'motion/react'

const PAGE_COUNT = 36

function SamplePanel({ onUseSample }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const pages = Array.from({ length: PAGE_COUNT }, (_, i) => i + 1)

  async function handleUse() {
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/sample/sample.pdf')
      if (!response.ok) {
        throw new Error('Could not load the sample PDF.')
      }
      const blob = await response.blob()
      const file = new File([blob], 'sample.pdf', { type: 'application/pdf' })
      onUseSample(file)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <aside className="w-full max-w-md bg-surface border border-line rounded-2xl shadow-lg shadow-black/40 p-6 flex flex-col gap-4">
      <div>
        <h2 className="text-xl font-semibold text-white">No PDF? Try this sample</h2>
        <p className="text-sm text-neutral-400">Scroll through the slides, then use them to generate a quiz.</p>
      </div>

      <motion.div
        layoutId="sample-pages"
        className="h-96 overflow-y-auto rounded-lg border border-line bg-page p-2 flex flex-col gap-2"
      >
        {pages.map((pageNumber) => (
          <img
            key={pageNumber}
            src={`/sample/page-${pageNumber}.png`}
            alt={`Sample page ${pageNumber}`}
            loading="lazy"
            className="w-full rounded"
          />
        ))}
      </motion.div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        onClick={handleUse}
        disabled={loading}
        className="bg-accent text-black hover:bg-accent-strong rounded-lg py-2 font-medium disabled:opacity-50"
      >
        {loading ? 'Loading sample…' : 'Use this PDF'}
      </button>
    </aside>
  )
}

export default SamplePanel