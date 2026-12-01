const API_URL = import.meta.env.VITE_API_URL

// Shared: turn a fetch response into data, or throw a readable error
async function handleResponse(response) {
  const data = await response.json().catch(() => null)

  if (!response.ok) {
    const message =
      typeof data?.detail === 'string'
        ? data.detail
        : `Request failed (${response.status})`
    throw new Error(message)
  }

  return data
}

// POST /resources/upload  (sends a file)
export async function uploadPdf(file) {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`${API_URL}/resources/upload`, {
    method: 'POST',
    body: formData,
  })
  return handleResponse(response)
}

// POST /quizzes/generate  (sends JSON)
export async function generateQuiz(resourceId, subject, educationLevel) {
  const response = await fetch(`${API_URL}/quizzes/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      resource_id: resourceId,
      subject: subject,
      education_level: educationLevel,
    }),
  })
  return handleResponse(response)
}

// POST /quizzes/submit  (sends JSON) — your turn, same pattern as generateQuiz
export async function submitQuiz(quizId, answers) {
  const response = await fetch(`${API_URL}/quizzes/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      quiz_id: quizId,
      answers: answers,
    }),
  })
  return handleResponse(response)
}