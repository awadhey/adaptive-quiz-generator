import { useState } from 'react'
import { submitQuiz } from '../api'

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
    <div className="w-full max-w-2xl flex flex-col gap-4">
      {quiz.questions.map((question) => (
        <div key={question.question_id} className="bg-white rounded-2xl shadow p-5 flex flex-col gap-3">
          <div className="flex gap-2 text-xs">
            <span className="bg-indigo-100 text-indigo-700 rounded-full px-2 py-0.5">{question.topic}</span>
            <span className="bg-slate-100 text-slate-600 rounded-full px-2 py-0.5">{question.difficulty}</span>
          </div>

          <p className="font-medium text-slate-800">
            {question.question_id}. {question.question_text}
          </p>

          {Object.entries(question.options).map(([letter, text]) => (
            <label
              key={letter}
              className="flex items-center gap-3 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50"
            >
              <input
                type="radio"
                name={`question-${question.question_id}`}
                checked={answers[question.question_id] === letter}
                onChange={() => selectAnswer(question.question_id, letter)}
              />
              <span className="text-sm text-slate-700">
                <strong>{letter}.</strong> {text}
              </span>
            </label>
          ))}
        </div>
      ))}

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-600">
          {answeredCount} of {totalCount} answered
        </span>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-indigo-600 text-white rounded-lg px-5 py-2 font-medium disabled:opacity-50"
        >
          {loading ? 'Checking…' : 'Submit answers'}
        </button>
      </div>
    </div>
  )
}

export default QuizView