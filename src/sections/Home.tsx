import React from 'react'
import Stack from '../components/Stack'

export default function Home() {
  return (
    <section
      id="home"
      className="home__container zone flex max-h-[80vh] min-[1000px]:min-h-screen flex-col gap-8 text-white sm:gap-4"
    >
      <div className='ml-6 mr-6 mt-12 tablet:ml-12 tablet:mr-0 tablet:mt-16 min-[1000px]:ml-25 min-[1000px]:mr-0 hd:mt-10 2xl:mt-25 leading-[1.05] [overflow-wrap:anywhere]'>
        <h1 className="text-offwhite font-bartle text-[11vw] mid:text-6xl 2xl:text-8xl underline decoration-blue-selection decoration-1 underline-offset-4">BOLD.</h1>
        <h1 className="text-offwhite font-bartle text-[11vw] mid:text-6xl 2xl:text-8xl underline decoration-blue-selection decoration-1 underline-offset-4">EAGER.</h1>
        <h1 className="text-offwhite font-bartle text-[11vw] mid:text-6xl 2xl:text-8xl underline decoration-blue-selection decoration-1 underline-offset-4">CREATIVE.</h1>
      </div>

      <div className="relative h-[28vw] w-[62vw] mid:h-[130px] mid:w-[280px] 2xl:h-[161px] 2xl:w-[340px] border border-blue-500 flex items-center justify-center ml-6 tablet:ml-12 min-[1000px]:ml-25">
        <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-1 border-blue-selection" />
        <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-1 border-blue-selection" />
        <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-1 border-blue-selection" />
        <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-1 border-blue-selection" />

        <h1 className="text-offwhite font-outfit text-[16vw] mid:text-7xl 2xl:text-9xl">Breno</h1>

        {/* underline */}
        <div className="absolute left-0 right-0 top-[79%] h-px bg-blue-500" />

        {/* linha vertical */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-full h-[10000px] border-l border-2 border-dotted border-blue-500" />

        {/* linha horizontal */}
        <div className="absolute right-full top-1/2 -translate-y-1/2 w-6 tablet:w-24 min-[1000px]:w-[300px] border-t border-2 border-dotted border-blue-500" />
      </div>

      <div className='flex justify-center flex-col gap-3 mt-auto pt-6 tablet:pt-8 hd:pt-4 2xl:pt-10 pb-0 tablet:pb-12 min-[1000px]:pb-26 px-4 font-extralight'>
        <h1 className='font-inter text-offwhite font-extralight text-2xl mid:text-4xl 2xl:text-5xl tracking-[0.2em] lowercase text-center'>
          tech stack
        </h1>

        <Stack />
      </div>
    </section>
  )
}