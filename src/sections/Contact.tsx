import React, { useState } from 'react'

const EMAIL = 'brenompereira252@gmail.com' 

const about = [
  'Olá, sou o Breno, desenvolvedor full stack formado em Análise e Desenvolvimento de Sistemas pelo Instituto Federal de São Paulo (IFSP).',

  'Tenho experiência prática no desenvolvimento de aplicações web utilizando Java, Spring Boot, React e TypeScript, incluindo APIs REST, microsserviços, sistemas de autenticação e integração com bancos de dados relacionais.',

  'Atualmente, desenvolvo projetos próprios para aprofundar meus conhecimentos e consolidar minha experiência com desenvolvimento de software. Busco uma oportunidade como desenvolvedor júnior, com foco em back-end ou full stack.'
]

const facts = [
  { label: 'foco', value: 'back-end com Java' },
  { label: 'estudando', value: 'websockets e microsserviços' }, 
  { label: 'local', value: 'Ribeirão Preto - SP' }, 
  { label: 'status', value: 'aberto a oportunidades' },
]

const socials = [
  { label: 'github', handle: '@BMP29', href: 'https://github.com/BMP29' },
  { label: 'linkedin', handle: '/in/brenompereira', href: 'https://www.linkedin.com/in/brenompereira' },
  { label: 'currículo', handle: 'abrir pdf', href: '/curriculo.pdf' },
]

function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id='contact' className='zone min-h-screen flex flex-col items-center px-6 py-16 sm:py-24'>
      <h1 className='zone font-inter text-offwhite font-extralight text-3xl sm:text-5xl tracking-[0.2em] lowercase text-center'>
        [ sobre mim ]
      </h1>

      <div className='mt-12 sm:mt-20 w-full max-w-5xl grid gap-12 lg:grid-cols-2 lg:gap-20'>
        {/* Sobre */}
        <div className='flex flex-col gap-10'>
          <div className='flex flex-col gap-5 border-l border-offwhite/20 pl-6'>
            {about.map((paragraph) => (
              <p
                key={paragraph}
                className='font-inter text-offwhite/80 font-extralight text-sm sm:text-lg leading-relaxed'
              >
                {paragraph}
              </p>
            ))}
          </div>

          <dl className='grid grid-cols-2 gap-px bg-offwhite/10 border border-offwhite/10'>
            {facts.map((fact) => (
              <div key={fact.label} className='bg-black p-4 flex flex-col gap-1'>
                <dt className='font-inter text-offwhite/50 font-extralight text-xs'>
                  [ {fact.label} ]
                </dt>
                <dd className='font-inter text-offwhite font-extralight text-sm sm:text-base'>
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Contato */}
        <div className='flex flex-col gap-8'>
          <h2 className='font-inter text-offwhite font-extralight text-2xl sm:text-3xl tracking-[0.2em] lowercase'>
            [ contato ]
          </h2>

          <p className='font-inter text-offwhite/70 font-extralight text-sm sm:text-base'>
            tem uma vaga, um projeto ou só quer trocar uma ideia? me chama.
          </p>

          <button
            type='button'
            onClick={copyEmail}
            className='group text-left border border-offwhite/20 p-5 sm:p-6 transition-colors hover:border-offwhite/60 cursor-pointer'
          >
            <span className='block font-inter text-offwhite/50 font-extralight text-xs'>
              [ {copied ? 'copiado!' : 'clique para copiar'} ]
            </span>
            <span className='block mt-2 font-inter text-offwhite font-extralight text-lg sm:text-2xl break-all'>
              {EMAIL}
            </span>
          </button>

          <ul className='flex flex-col'>
            {socials.map((social) => (
              <li key={social.label} className='border-b border-offwhite/10 first:border-t'>
                <a
                  href={social.href}
                  target='_blank'
                  rel='noreferrer'
                  className='group flex items-center justify-between py-4 font-inter text-offwhite font-extralight'
                >
                  <span className='text-sm sm:text-xl'>[ {social.label} ]</span>
                  <span className='flex items-center gap-3 text-offwhite/50 text-xs sm:text-sm transition-colors group-hover:text-offwhite'>
                    {social.handle}
                    <span className='transition-transform group-hover:translate-x-1'>→</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <footer className='mt-auto pt-16 font-inter text-offwhite/40 font-extralight text-xs'>
        [ feito com React e Tailwind ]
      </footer>
    </section>
  )
}

export default Contact