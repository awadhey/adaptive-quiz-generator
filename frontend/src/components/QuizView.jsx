import { useState } from 'react'
import { submitQuiz } from '../api'

const DIFFICULTY_STYLES = {
  easy: 'bg-green-400/10 text-green-400',
  medium: 'bg-accent/10 text-accent',
  hard: 'bg-orange-400/10 text-orange-400',
}

function QuizView({ quiz, onResults }) {
  const [answers, setAnswers] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const answeredCount = Object.keys(answers).length
  const totalCount = quiz.questions.length

  function selectAnswer(questionId, letter) {
    setAnswers({ ...answers, [questionId]: letter })
  }

  async function handleSubmit() {
    setError('')
    setLoading(true)

    const answerList = Object.entries(answers).map(([questionId, letter]) => ({
      question_id: Number(questionId),
      selected_option: letter,
    }))

    try {
      const results = await submitQuiz(quiz.quiz_id, answerList)
      onResults(results)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-5xl flex flex-col gap-4">
      <div className= "grid gap-4 md:grid-cols-2">
        {quiz.questions.map((question) => (
          <div key={question.question_id} className="bg-surface border border-line rounded-2xl shadow-lg shadow-black/40 p-5 flex flex-col gap-3">
          <div className="flex gap-2 text-xs">
            <span className="bg-white/5 border border-line text-neutral-300 rounded-full px-2 py-0.5">{question.topic}</span>
            <span className={`rounded-full px-2 py-0.5 ${DIFFICULTY_STYLES[question.difficulty]}`}>{question.difficulty}</span>
          </div>

          <p className="font-medium text-white">
            {question.question_id}. {question.question_text}
          </p>

          {Object.entries(question.options).map(([letter, text]) => (
            <label
              key={letter}
              className={`flex items-center gap-3 border rounded-lg px-3 py-2 cursor-pointer transition-colors ${
                answers[question.question_id] === letter
                  ? 'border-accent bg-accent/10'
                  : 'border-line hover:bg-white/5'
              }`}
            >
              <input
                className="accent-accent"
                type="radio"
                name={`question-${question.question_id}`}
                checked={answers[question.question_id] === letter}
                onChange={() => selectAnswer(question.question_id, letter)}
              />
              <span className="text-sm text-neutral-200">
                <strong>{letter}.</strong> {text}
              </span>
            </label>
          ))}
        </div>
      ))}
      </div>
      

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="sticky bottom-4 flex items-center justify-between bg-surface/90 backdrop-blur border border-line rounded-2xl px-5 py-3">
        <span className="text-sm text-neutral-400">
          {answeredCount} of {totalCount} answered
        </span>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-accent text-black hover:bg-accent-strong rounded-lg px-5 py-2 font-medium disabled:opacity-50"
        >
          {loading ? 'Checking…' : 'Submit answers'}
        </button>
      </div>
    </div>
  )
}

export default QuizView