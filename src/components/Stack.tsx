import React from 'react'

const stack = [
  ['Java', 'SpringBoot', 'PostgreSql', 'React'],
  ['Tailwind', 'Next', 'Express', 'Postman', 'Git'],
]

export default function Stack() {
  return (
    <div className='flex flex-col gap-1 font-extralight'>
      {stack.map((row, i) => (
        <ul key={i} className='flex flex-wrap justify-center gap-x-3 gap-y-1 tablet:gap-x-4 min-[1000px]:gap-x-6'>
          {row.map((tech) => (
            <li key={tech}>
              <span className='font-inter text-offwhite text-xs tablet:text-2xl min-[1000px]:text-2xl'>
                [ {tech} ]
              </span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}