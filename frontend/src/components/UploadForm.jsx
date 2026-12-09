import { useState } from 'react'
import { uploadPdf, generateQuiz } from '../api'
import { motion} from 'motion/react'

function UploadForm({ file, isSample, onFileChange, onQuizReady }) {
  const [subject, setSubject] = useState('')
  const [educationLevel, setEducationLevel] = useState('University')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const resource = await uploadPdf(file)
      const quiz = await generateQuiz(resource.resource_id, subject, educationLevel)
      onQuizReady(quiz)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.form
      layout
      onSubmit={handleSubmit}
        className="w-full max-w-md bg-surface border border-line rounded-2xl shadow-lg shadow-black/40 p-6 flex flex-col gap-4"
    >
      <h2 className="text-xl font-semibold text-white">Create a quiz</h2>

      <label className="flex flex-col gap-1 text-sm text-white">
        Study material (PDF)
        <input
          key= {isSample ? 'sample' : 'user-file'}
          type="file"
          accept="application/pdf"
          onChange={(e) => onFileChange(e.target.files[0])}
          className="text-sm text-neutral-400 file:mr-4 file:rounded-full file:border-0 file:bg-accent file:px-4 file:py-2 file:font-medium file:text-black hover:file:bg-accent-strong"
        />
      </label> 
        {file && isSample && (
          <motion.div
            layoutId="sample-pages"
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 rounded-lg border border-accent/40 bg-page p-2"
          >
            <img src="/sample/page-1.png" alt="" className="h-12 w-16 object-cover rounded" />
            <span className="text-sm text-accent">sample.pdf</span>
          </motion.div>
        )}

        {file && !isSample && (
          <p className="text-xs text-neutral-400">
            Selected: <span className="text-accent">{file.name}</span>
          </p>
        )}

      <label className="flex flex-col gap-1 text-sm text-white">
        Subject
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="e.g. Artificial Intelligence"
           className="bg-page border border-line rounded-lg px-3 py-2 text-white placeholder:text-neutral-500 focus:outline-none focus:border-accent"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm text-white">
        Education level
        <select
          value={educationLevel}
          onChange={(e) => setEducationLevel(e.target.value)}
           className="bg-page border border-line rounded-lg px-3 py-2 text-white placeholder:text-neutral-500 focus:outline-none focus:border-accent"
        >
          <option>High School</option>
          <option>University</option>
          <option>Postgraduate</option>
        </select>
      </label>

       {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={loading || !file || !subject}
        className="bg-accent text-black hover:bg-accent-strong rounded-lg py-2 font-medium disabled:opacity-50"
      >
        {loading ? 'Generating quiz… this can take up to a minute' : 'Generate quiz'}
      </button>
    </motion.form>
  )
}

export default UploadForm