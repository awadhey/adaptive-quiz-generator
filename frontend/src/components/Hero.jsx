import { useEffect, useState } from 'react'                        

function Hero() {
  const [progress, setProgress] = useState(0)                      

  useEffect(() => {                                                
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
  
    const rollStyle = {
    transform: `perspective(400px) rotateX(${progress * -85}deg)`,
    transformOrigin: 'center bottom',
    opacity: 1 - progress,
  }

  return (
    <section className="relative h-screen flex items-center justify-center px-6">
      <div                                                         
        className="flex flex-col items-center text-center gap-6"
        style={rollStyle}
      >
        <h1 className="text-5xl md:text-7xl font-bold text-accent">Welcome</h1>

        <p className="max-w-xl text-lg text-neutral-300">
          Upload your lecture slides or notes and get an AI-generated quiz in seconds,
          with topic-by-topic feedback on what to study next.
        </p>

        <button
          onClick={scrollToApp}
          aria-label="Get started"
          className="mt-8 animate-bounce rounded-full bg-accent shadow-lg shadow-yellow-500/20 p-3 text-black hover:bg-accent-strong"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
        <p
            className="absolute bottom-6 right-6 text-sm text-neutral-400"
            style={rollStyle}
        >
            An app by<br /> 
            <span className="text-accent font-medium">Awadhey Bhardwaj</span>
      </p>
    </section>
  )
}

export default Hero