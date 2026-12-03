import { useState } from 'react'
import { uploadPdf, generateQuiz } from '../api'

function UploadForm({ onQuizReady }) {
  const [file, setFile] = useState(null)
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
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md bg-white rounded-2xl shadow p-6 flex flex-col gap-4"
    >
      <h2 className="text-xl font-semibold text-slate-800">Create a quiz</h2>

      <label className="flex flex-col gap-1 text-sm text-slate-700">
        Study material (PDF)
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
          className="text-sm"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm text-slate-700">
        Subject
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="e.g. Artificial Intelligence"
          className="border border-slate-300 rounded-lg px-3 py-2"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm text-slate-700">
        Education level
        <select
          value={educationLevel}
          onChange={(e) => setEducationLevel(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2"
        >
          <option>High School</option>
          <option>University</option>
          <option>Postgraduate</option>
        </select>
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading || !file || !subject}
        className="bg-indigo-600 text-white rounded-lg py-2 font-medium disabled:opacity-50"
      >
        {loading ? 'Generating quiz… this can take up to a minute' : 'Generate quiz'}
      </button>
    </form>
  )
}

export default UploadForm