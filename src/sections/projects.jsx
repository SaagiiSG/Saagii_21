import React, { useState } from 'react'
import SectionHeader from '../components/SectionHeader.jsx'
import { WarpCarousel } from '@/components/ui/warp-carousel'

// Outside the component on purpose: a new cards array on every render would rebuild the WebGL carousel.
// Screenshots + logos live in public/projects/ (same origin, so WebGL can read them).
const projects = [
    {
        link: "https://flowersos.co/",
        linkLabel: "visit FlowersOS",
        card: { title: "FlowersOS\nSAT platform", footer: "SAT prep, 700+ users", note: "flowersos.co", image: "/projects/flowersos.jpg", logo: "/projects/flowersos-logo.png" },
    },
    {
        link: "https://sait-exec-hub.vercel.app",
        linkLabel: "visit RTOS",
        card: { title: "RTOS\nRotaract OS", footer: "Tasks, hours and calendar for clubs", note: "sait-exec-hub.vercel.app", image: "/projects/rtos.jpg", logo: "/projects/rtos-logo.png" },
    },
    {
        link: "https://megabyte-sait.vercel.app",
        linkLabel: "visit MegaByte",
        card: { title: "MegaByte\nclub website", footer: "Site for SAIT's tech club", note: "megabyte-sait.vercel.app", image: "/projects/megabyte.jpg", logo: "/projects/megabyte-logo.png" },
    },
    {
        link: "https://neonedu.net/",
        linkLabel: "visit NEON EDU",
        card: { title: "NEON EDU\nwebsite", footer: "Designed and built the site", note: "neonedu.net", image: "/projects/neonedu.jpg", logo: "/projects/neonedu-logo.png" },
    },
    {
        link: "https://skilltrii.vercel.app",
        linkLabel: "visit Skilltrii",
        card: { title: "Skilltrii\nskill map app", footer: "Hack the Change 2026, UI/UX", note: "skilltrii.vercel.app", image: "/projects/skilltrii.jpg", logo: "/projects/skilltrii-logo.png" },
    },
    {
        link: "https://goatacademy.vercel.app",
        linkLabel: "visit GOAT Academy",
        card: { title: "GOAT Academy\nfunnel + video skills", footer: "Built for an AI course community", note: "goatacademy.vercel.app", image: "/projects/goat.jpg", logo: "/projects/goat-logo.png" },
    },
    {
        link: "https://www.instagram.com/saagii_so/",
        linkLabel: "watch on Instagram",
        // shortcut: Instagram blocks logged-out screenshots, so this card shows the logo in an ensō; drop a grid screenshot in as image when there is one
        card: { title: "saagii_so\nfounder content", footer: "Reels on building FlowersOS", note: "instagram.com/saagii_so", logo: "/projects/saagii-so-logo.png" },
    },
    {
        link: "https://lambda.global/ai/instructor/61",
        linkLabel: "meet the instructor",
        card: { title: "AI Instructor\nat Lambda", footer: "Content on using AI well", note: "lambda.global", image: "/projects/lambda.jpg", logo: "/projects/lambda-logo.png" },
    },
]

const cards = projects.map((p, i) => ({ ...p.card, value: String(i + 1).padStart(2, "0") }))

export default function Projects(){
    const [front, setFront] = useState(0)
    // pause while the visitor is on it, so the link doesn't change under their cursor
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
                {/* wider than the phone screen so the front card stays readable; the side flares fall off-screen */}
                <div className="w-[170vw] sm:w-full sm:max-w-[1100px] h-[460px] sm:h-[min(72vh,640px)] shrink-0">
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
                <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 text-[20px] font-body font-light underline underline-offset-4 opacity-80 hover:opacity-100 hover:text-(--vermillion) duration-300 active:scale-[0.98]"
                >
                    {p.linkLabel} <span aria-hidden="true">{">"}</span>
                </a>
            </div>
        </article>
    )
}
