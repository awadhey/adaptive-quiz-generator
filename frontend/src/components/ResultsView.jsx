function ResultsView({ results, onRestart }) {
  const { evaluations, weighted_accuracy, difficulty_plan } = results

  const correctCount = evaluations.filter((evaluation) => evaluation.is_correct).length
  const totalCount = evaluations.length

  return (
    <div className="w-full max-w-2xl flex flex-col gap-4">
      {/* Overall score */}
      <div className="bg-white rounded-2xl shadow p-6 text-center">
        <p className="text-sm text-slate-500">Your score</p>
        <p className="text-4xl font-bold text-indigo-600">
          {correctCount} / {totalCount}
        </p>
      </div>

      {/* Performance by topic */}
      <div className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-slate-800">Performance by topic</h2>

        {Object.entries(weighted_accuracy).map(([topic, accuracy]) => {
          const percent = Math.round(accuracy * 100)
          return (
            <div key={topic} className="flex flex-col gap-1">
              <div className="flex justify-between text-sm">
                <span className="text-slate-700">{topic}</span>
                <span className="text-slate-500">
                  {percent}% · next: <strong>{difficulty_plan[topic]}</strong>
                </span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full">
                <div
                  className="h-2 bg-indigo-500 rounded-full"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Question feedback */}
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

      <button
        onClick={onRestart}
        className="bg-indigo-600 text-white rounded-lg py-2 font-medium"
      >
        Try another quiz
      </button>
    </div>
  )
}

export default ResultsView