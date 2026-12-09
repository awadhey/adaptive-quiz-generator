import { DIFFICULTY_STYLES, NEXT_STEP_MESSAGES } from '../difficulty'

function ResultsView({ results, onRestart }) {
  const { evaluations, weighted_accuracy, difficulty_plan } = results

  const correctCount = evaluations.filter((evaluation) => evaluation.is_correct).length
  const totalCount = evaluations.length
  const topics = Object.keys(weighted_accuracy)

  return (
    <div className="w-full max-w-6xl flex flex-col gap-6">
      {/* Top section: left column + performance box */}
      <div className="grid gap-6 md:grid-cols-3">

        {/* Left column */}
        <div className="flex flex-col gap-6">
          {/* Score */}
          <div className="bg-surface border border-accent/40 rounded-2xl shadow-lg shadow-yellow-500/10 p-6 text-center">
            <p className="text-sm uppercase tracking-wider text-neutral-400">Your score</p>
            <p className="text-6xl font-bold text-accent mt-2">
              {correctCount} / {totalCount}
            </p>
          </div>

          {/* Topics covered */}
          <div className="bg-surface border border-line rounded-2xl shadow-lg shadow-black/40 p-6 flex flex-col gap-3">
            <h2 className="text-sm uppercase tracking-wider text-neutral-400">Topics covered</h2>
            <div className="flex flex-wrap gap-2">
              {topics.map((topic) => (
                <span
                  key={topic}
                  className="bg-white/5 border border-line text-neutral-200 rounded-full px-3 py-1 text-sm"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Performance by topic (takes 2 of the 3 columns) */}
        <div className="md:col-span-2 bg-surface border border-line rounded-2xl shadow-lg shadow-black/40 p-6 flex flex-col gap-5">
          <h2 className="text-lg font-semibold text-white">Performance by topic</h2>

          {Object.entries(weighted_accuracy).map(([topic, accuracy]) => {
            const percent = Math.round(accuracy * 100)
            const next = difficulty_plan[topic]
            return (
              <div key={topic} className="flex items-center gap-6">
                {/* Left: name, bar, message */}
                <div className="flex-1 flex flex-col gap-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-neutral-200">{topic}</span>
                    <span className="text-neutral-400">{percent}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full">
                    <div
                      className="h-2 bg-accent rounded-full"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <p className="text-xs text-neutral-500">{NEXT_STEP_MESSAGES[next]}</p>
                </div>

                {/* Right: the next-stage pill */}
                <div className={`shrink-0 rounded-xl px-4 py-2 text-center ${DIFFICULTY_STYLES[next]}`}>
                  <p className="text-[10px] uppercase tracking-wider opacity-70">Next</p>
                  <p className="font-bold uppercase">→ {next}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Answers & explanations: one big box with a grid of cards */}
      <div className="bg-surface border border-line rounded-2xl shadow-lg shadow-black/40 p-6 flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-white">Answers & explanations</h2>

        <div className="grid gap-4 md:grid-cols-2">
          {evaluations.map((evaluation) => (
            <div
              key={evaluation.question_id}
              className={`bg-white rounded-2xl shadow p-5 flex flex-col gap-2 border-l-4 ${
                evaluation.is_correct ? 'border-green-500' : 'border-red-500'
              }`}
            >
              <p className="font-medium text-slate-800">
                {evaluation.is_correct ? '✅' : '❌'} {evaluation.question_id}. {evaluation.question_text}
              </p>

              <p className="text-sm text-slate-600">
                Your answer: <strong>{evaluation.selected_option ?? 'Skipped'}</strong>
              </p>

              {!evaluation.is_correct && (
                <>
                  <p className="text-sm text-slate-600">
                    Correct answer: <strong>{evaluation.correct_option}. {evaluation.correct_answer_text}</strong>
                  </p>
                  <p className="text-sm text-slate-500 italic">{evaluation.explanation}</p>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onRestart}
        className="self-end bg-accent text-black hover:bg-accent-strong rounded-lg px-6 py-2 font-medium"
      >
        Try another quiz
      </button>
    </div>
  )
}

export default ResultsView