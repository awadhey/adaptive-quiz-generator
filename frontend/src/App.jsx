import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL

function App() {
  const [status, setStatus] = useState('checking...')

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((response) => response.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('backend not reachable'))
  }, [])

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold text-indigo-600">
        Adaptive Quiz Generator
      </h1>
      <p className="text-slate-600">Backend: {status}</p>
    </div>
  )
}

export default App