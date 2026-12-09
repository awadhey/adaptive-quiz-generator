import { useEffect, useState } from 'react'

function Navbar({ alwaysVisible, onHome }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > window.innerHeight * 0.8)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
    const show = visible || alwaysVisible

  function goHome(event) {
    event.preventDefault()
    onHome()
  }
  const linkFade = `transition-opacity duration-700 ${show ? 'opacity-100 delay-500' : 'opacity-0'}`

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out ${
        show ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}
    >
      <div className=" mx-auto px-6 h-14 grid grid-cols-[0.5fr_auto_0.5fr] items-center">
        <span className="font-bold text-white ">QuizGen</span>

        <ul
          className={`flex gap-8 text-sm text-black font-bold bg-accent rounded-full px-6 py-2 shadow-lg shadow-yellow-500/20 overflow-hidden whitespace-nowrap transition-all duration-700 ease-out ${
            show ? 'max-w-md delay-400' : 'max-w-6 pointer-events-none'
          }`}
        >
          <li className={linkFade}><a href="#" onClick={goHome} className="hover:text-neutral-700">Home</a></li>
          <li className={linkFade}><a href="#about" className="hover:text-neutral-700">About</a></li>
          <li className={linkFade}><a href="#contact" className="hover:text-neutral-700">Contact</a></li>
        </ul>

        <div></div>
      </div>
    </nav>
  )
}

export default Navbar