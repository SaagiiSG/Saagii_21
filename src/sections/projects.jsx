import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader.jsx'
import { WarpCarousel } from '@/components/ui/warp-carousel'

// Bare logo marks (transparent PNG, same origin so WebGL can read them) live in public/projects/.
const projects = [
    { name: "FlowersOS", role: "SAT platform", domain: "flowersos.co", link: "https://flowersos.co/", logo: "/projects/flowersos.png" },
    { name: "RTOS", role: "Rotaract OS", domain: "sait-exec-hub.vercel.app", link: "https://sait-exec-hub.vercel.app", logo: "/projects/rtos.png" },
    { name: "MegaByte", role: "club website", domain: "megabyte-sait.vercel.app", link: "https://megabyte-sait.vercel.app", logo: "/projects/megabyte.png" },
    { name: "NEON EDU", role: "website", domain: "neonedu.net", link: "https://neonedu.net/", logo: "/projects/neonedu.png" },
    { name: "Skilltrii", role: "skill map app", domain: "skilltrii.vercel.app", link: "https://skilltrii.vercel.app", logo: "/projects/skilltrii.png" },
    { name: "GOAT Academy", role: "funnel + video skills", domain: "goatacademy.vercel.app", link: "https://goatacademy.vercel.app", logo: "/projects/goat.png" },
    { name: "saagii_so", role: "founder content", domain: "instagram.com/saagii_so", link: "https://www.instagram.com/saagii_so/", logo: "/projects/saagii-so.png" },
    { name: "AI Instructor", role: "at Lambda", domain: "lambda.global", link: "https://lambda.global/ai/instructor/61", logo: "/projects/lambda.png" },
]

// Outside the component on purpose: a new cards array on every render would rebuild the WebGL carousel.
const cards = projects.map((p, i) => ({ title: p.name, value: String(i + 1).padStart(2, "0"), footer: p.role, logo: p.logo }))

const EASE = [0.23, 1, 0.32, 1]

export default function Projects(){
    const [front, setFront] = useState(0)
    // pause while the visitor is on it, so the name doesn't change under their cursor
    const [paused, setPaused] = useState(false)
    const p = projects[front]

    return(
        <article id='WORK' className="w-full min-h-screen flex flex-col justify-center items-center overflow-hidden py-24">
            <SectionHeader className='w-[85%] sm:w-[65%] mb-4'>Projects</SectionHeader>
            <div
                className="w-full flex flex-col items-center"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onFocus={() => setPaused(true)}
                onBlur={() => setPaused(false)}
            >
                {/* wider than a phone screen so the front logo stays big; the side drags fall off-screen */}
                <div className="w-[170vw] sm:w-full h-[440px] sm:h-[min(64vh,620px)] shrink-0">
                    <WarpCarousel
                        cards={cards}
                        step={1}
                        interval={4.5}
                        autoplay={!paused}
                        ink
                        glow="#f7f5f0"
                        background="#f7f5f0"
                        font='"Outfit", system-ui, sans-serif'
                        ariaLabel="Projects"
                        onIndexChange={setFront}
                    />
                </div>

                {/* the front project, written in big like the rest of the site; the name is the link */}
                <div className="w-[85%] sm:w-[65%] min-h-[150px] sm:min-h-[210px] -mt-4 sm:-mt-10">
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={p.name}
                            initial={{ clipPath: "inset(0 100% 0 0)", filter: "blur(6px)", opacity: 0.5 }}
                            animate={{ clipPath: "inset(0 0% 0 0)", filter: "blur(0px)", opacity: 1 }}
                            exit={{ opacity: 0, filter: "blur(4px)", transition: { duration: 0.25 } }}
                            transition={{ duration: 0.8, ease: EASE }}
                        >
                            <span className="block text-[13px] tracking-[4px] opacity-40 font-body">{String(front + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                            <a
                                href={p.link}
                                target="_blank"
                                rel="noreferrer"
                                className="block text-[44px] sm:text-[clamp(72px,8vw,128px)] leading-[1] tracking-[-0.02em] hover:text-(--vermillion) duration-300"
                            >
                                {p.name}
                            </a>
                            <span className="block mt-3 font-body tracking-[4px] text-[14px] sm:text-[16px] text-(--ink-soft)">
                                {p.role} · {p.domain} <span aria-hidden="true" className="text-(--vermillion)">↗</span>
                            </span>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </article>
    )
}
