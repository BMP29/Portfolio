import Home from './sections/Home'
import Navbar from './components/navbar'
import './styles/global.css'
import Marquee from './components/marquee'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

function App() {

  return (
    <>
      <div className='bg-black-bg-primary'>
        <div className='fixed z-40 top-4 right-4 sm:top-15 sm:right-15 flex gap-3 sm:gap-5 items-center'>
          <a
            href="https://github.com/BMP29"
            target='_blank'
            rel='noreferrer'
            className='rounded-full bg-black-bg-primary/70 backdrop-blur p-2 sm:p-0 sm:bg-transparent sm:backdrop-blur-none'
          >
            <img
              src={`${import.meta.env.BASE_URL}icons/github.svg`}
              alt="github logo"
              className="h-6 w-6 sm:h-8 sm:w-8"
            />
          </a>

          <a
            href="https://www.linkedin.com/in/brenompereira/"
            target='_blank'
            rel='noreferrer'
            className='rounded-full bg-black-bg-primary/70 backdrop-blur p-2 sm:p-0 sm:bg-transparent sm:backdrop-blur-none'
          >
            <img
              src={`${import.meta.env.BASE_URL}icons/linkedin.svg`}
              alt="linkedin logo"
              className="h-6 w-6 sm:h-8 sm:w-8"
            />
          </a>
        </div>
        <Home />
        <Projects />
        <Contact />
        <Navbar />

        <div className='fixed top-0 right-[-60px] z-0'>
          <Marquee />
          <Marquee reverse={true} />
        </div>
      </div>
    </>
  )
}

export default App
