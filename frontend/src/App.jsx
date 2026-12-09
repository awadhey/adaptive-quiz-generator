import { useEffect, useState } from 'react'
import UploadPage from './components/UploadPage'
import QuizView from './components/QuizView'
import ResultsView from './components/ResultsView'
import Hero from './components/Hero'
import Navbar from './components/Navbar'


function App() {
  const [quiz, setQuiz] = useState(null)
  const [results, setResults] = useState(null)
    function handleRestart() {
    setQuiz(null)
    setResults(null)
    }
    const onLanding = !quiz && !results
    

    useEffect(() => {
      if (quiz || results) {
        window.scrollTo({ top: 0 })
      }
    }, [quiz, results])

    function handleHome() {
      handleRestart()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }    
  
  let screen
  if (results) {
    screen = <ResultsView results={results} onRestart={handleRestart} />
  } else if (quiz) {
    screen = <QuizView quiz={quiz} onResults={setResults} />
  } else {
    screen = <UploadPage onQuizReady={setQuiz} />
  }

  return (
    <div className="min-h-screen">
      <Navbar alwaysVisible={!onLanding} onHome={handleHome} />
      <div className="bg-pattern fixed inset-0 -z-10" />
      {onLanding && <Hero />}

        <section
          id="app-section"
          className="min-h-screen flex flex-col items-center gap-6 pt-24 pb-12 px-4"
        >
          <h2 className="text-3xl font-bold text-accent">Adaptive Quiz Generator</h2>
          {screen}
        </section>
    </div>
  )
}

export default App