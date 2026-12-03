import { useState } from 'react'
import UploadForm from './components/UploadForm'

function App() {
  const [quiz, setQuiz] = useState(null)

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center gap-6 py-12 px-4">
      <h1 className="text-3xl font-bold text-indigo-600">Adaptive Quiz Generator</h1>

      {quiz ? (
        <pre className="w-full max-w-2xl bg-white p-4 rounded-xl text-xs overflow-auto">
          {JSON.stringify(quiz, null, 2)}
        </pre>
      ) : (
        <UploadForm onQuizReady={setQuiz} />
      )}
    </div>
  )
}

export default App