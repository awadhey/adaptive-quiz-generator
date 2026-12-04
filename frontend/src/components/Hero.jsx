import { useEffect, useState } from 'react'                        // NEW

function Hero() {
  const [progress, setProgress] = useState(0)                      // NEW

  useEffect(() => {                                                // NEW
    function handleScroll() {
      const scrolled = window.scrollY / window.innerHeight
      setProgress(Math.min(scrolled, 1))
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  function scrollToApp() {
    document.getElementById('app-section').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="h-screen flex items-center justify-center px-6">
      <div                                                         // NEW wrapper that tilts
        className="flex flex-col items-center text-center gap-6"
        style={{
          transform: `perspective(400px) rotateX(${progress * -85}deg)`,
          transformOrigin: 'center bottom',
          opacity: 1 - progress,
        }}
      >
        <h1 className="text-5xl md:text-7xl font-bold text-indigo-600">Welcome</h1>

        <p className="max-w-xl text-lg text-slate-600">
          Upload your lecture slides or notes and get an AI-generated quiz in seconds,
          with topic-by-topic feedback on what to study next.
        </p>

        <button
          onClick={scrollToApp}
          aria-label="Get started"
          className="mt-8 animate-bounce rounded-full bg-white shadow p-3 text-indigo-600 hover:bg-indigo-50"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </section>
  )
}

export default Hero