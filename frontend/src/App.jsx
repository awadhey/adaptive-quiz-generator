import { useState } from 'react'
import UploadForm from './components/UploadForm'
import QuizView from './components/QuizView'

function App() {
  const [quiz, setQuiz] = useState(null)
  const [results, setResults] = useState(null)

  let screen
  if (results) {
    screen = (
      <pre className="w-full max-w-2xl bg-white p-4 rounded-xl text-xs overflow-auto">
        {JSON.stringify(results, null, 2)}
      </pre>
    )
  } else if (quiz) {
    screen = <QuizView quiz={quiz} onResults={setResults} />
  } else {
    screen = <UploadForm onQuizReady={setQuiz} />
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center gap-6 py-12 px-4">
      <h1 className="text-3xl font-bold text-indigo-600">Adaptive Quiz Generator</h1>
      {screen}
    </div>
  )
}

export default App