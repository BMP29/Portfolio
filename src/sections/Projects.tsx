import React from 'react'

const projects = [
  {
    name: 'Trellis Kanban',
    description: 'Aplicação web full stack de quadros kanban para organizar tarefas em listas e cards. Arquitetura separada em backend REST e servidor de autorização próprio (OAuth2 / OpenID Connect), com interface em React e dados persistidos em PostgreSQL. Projeto pessoal em desenvolvimento.',
    stack: [
      'Java',
      'SpringBoot',
      'Spring Security',
      'OAuth2',
      'JPA',
      'PostgreSql',
      'React',
      'Tailwind',
      'Git',
    ],
    github: 'https://github.com/BMP29/Trellis-Kanban-WebApp',
    demo: null,
  },
  {
    name: 'Authentication Provider',
    description: 'Servidor de autorização OAuth2 / OpenID Connect com cadastro de usuários, verificação de e-mail por código e registro dinâmico de clients.',
    stack: ['Java', 'SpringBoot', 'PostgreSql'],
    github: 'https://github.com/BMP29/Authentication-Provider',
    demo: null,
  },
  {
    name: 'Project Todo List',
    description: 'Aplicação web de lista de tarefas organizada por projetos, feita em JavaScript puro com Webpack.',
    stack: ['JavaScript', 'Webpack', 'HTML', 'CSS'],
    github: 'https://github.com/BMP29/Project-Todo-List',
    demo: 'https://bmp29.github.io/Project-Todo-List/',
  },
]

function Projects() {
  return (
    <section id='projects' className='zone min-h-screen flex flex-col items-center px-6 py-16 sm:py-24 '>
      <h1 className='font-inter text-offwhite font-extralight text-3xl sm:text-5xl tracking-[0.2em] lowercase text-center'>
        [ projects ]
      </h1>

      <ul className='mt-12 sm:mt-20 w-full max-w-4xl 2xl:max-w-[1500px] grid gap-6 grid-cols-1 sm:grid-cols-2'>
        {projects.map((project) => (
          <li
            key={project.name}
            className='flex flex-col gap-4 border border-offwhite/20 p-6 transition-colors hover:border-offwhite/60'
          >
            <h2 className='font-inter text-offwhite font-extralight text-xl sm:text-2xl'>
              {project.name}
            </h2>

            <p className='font-inter text-offwhite/70 font-extralight text-sm sm:text-base'>
              {project.description}
            </p>

            <ul className='flex flex-wrap gap-x-3 gap-y-1'>
              {project.stack.map((tech) => (
                <li key={tech} className='font-inter text-offwhite/60 font-extralight text-xs sm:text-sm'>
                  [ {tech} ]
                </li>
              ))}
            </ul>

            <div className='mt-auto flex gap-4 font-inter font-extralight text-sm sm:text-base text-offwhite'>
              <a href={project.github} target='_blank' rel='noreferrer' className='hover:underline'>
                [ github ]
              </a>
              {project.demo && (
                <a href={project.demo} target='_blank' rel='noreferrer' className='hover:underline'>
                  [ demo ]
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Projects