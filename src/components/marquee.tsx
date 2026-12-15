import React from 'react'

export default function Marquee({ reverse = false }) {

    return (
        <div className='main__container rotate-24'>
            <section
                className={`${reverse
                        ? "enable-animation marquee--reverse"
                        : "enable-animation"
                    }`}
            >
                <div className='marquee'>
                    <ul className='marquee__content'>
                        <div className='marquee_item'>
                            <span className='
                                font-bartle 
                                [-webkit-text-stroke:1px_var(--color-border-gray)]
                                text-9xl
                                text-transparent' >
                                BACKEND DEVELOPER
                            </span>
                        </div>

                        <div className='marquee_item'>
                            <span className='
                                font-bartle 
                                [-webkit-text-stroke:1px_var(--color-border-gray)]
                                text-9xl
                                text-transparent' >
                                BACKEND DEVELOPER
                            </span>
                        </div>
                    </ul>

                    <ul aria-hidden="true" className='marquee__content'>
                        <div className='marquee_item'>
                            <span className='
                                font-bartle 
                                [-webkit-text-stroke:1px_var(--color-border-gray)]
                                text-9xl
                                text-transparent' >
                                BACKEND DEVELOPER
                            </span>
                        </div>

                        <div className='marquee_item'>
                            <span className='
                                font-bartle 
                                [-webkit-text-stroke:1px_var(--color-border-gray)]
                                text-9xl
                                text-transparent' >
                                BACKEND DEVELOPER
                            </span>
                        </div>
                    </ul>

                                        <ul aria-hidden="true" className='marquee__content'>
                        <div className='marquee_item'>
                            <span className='
                                font-bartle 
                                [-webkit-text-stroke:1px_var(--color-border-gray)]
                                text-9xl
                                text-transparent' >
                                BACKEND DEVELOPER
                            </span>
                        </div>

                        <div className='marquee_item'>
                            <span className='
                                font-bartle 
                                [-webkit-text-stroke:1px_var(--color-border-gray)]
                                text-9xl
                                text-transparent' >
                                BACKEND DEVELOPER
                            </span>
                        </div>
                    </ul>
                </div>
            </section>
        </div>
    )
}
