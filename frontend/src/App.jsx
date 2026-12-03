import { useState } from 'react'
import UploadForm from './components/UploadForm'
import QuizView from './components/QuizView'
import ResultsView from './components/ResultsView'

function App() {
  const [quiz, setQuiz] = useState(null)
  const [results, setResults] = useState(null)
    function handleRestart() {
    setQuiz(null)
    setResults(null)
  }

  let screen
  if (results) {
    screen = <ResultsView results={results} onRestart={handleRestart} />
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