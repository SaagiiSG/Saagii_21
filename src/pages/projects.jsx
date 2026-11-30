import React, { useState } from 'react'
import SectionHeader from '../components/SectionHeader.jsx'
import { WarpCarousel, WARP_CAROUSEL_CARDS as REF } from '../components/ui/warp-carousel.tsx'

// Outside the component on purpose: a new cards array on every render would rebuild the WebGL carousel.
const projects = [
    {
        link: "https://flowersos.co/",
        linkLabel: "visit FlowersOS",
        card: {
            title: "FlowersOS\nSAT platform",
            footer: "SAT prep, 700+ users",
            detail: "cross",
            labels: ["flowersos.co"],
            mesh: REF[3].mesh, numeral: ["#fffdf8", "#e8603f"], accent: "#ff6a3d", glow: "#e84396",
        },
    },
    {
        link: "https://sait-exec-hub.vercel.app",
        linkLabel: "visit RTOS",
        card: {
            title: "RTOS\nRotaract OS",
            footer: "Tasks, hours and calendar for clubs",
            detail: "ring",
            mesh: REF[0].mesh, numeral: ["#3ad2ff", "#8cf6ff"], accent: "#7fe8ff", glow: "#12b0e8",
        },
    },
    {
        link: "https://megabyte-sait.vercel.app",
        linkLabel: "visit MegaByte",
        card: {
            title: "MegaByte\nclub website",
            footer: "Site for SAIT's tech club",
            detail: "wave",
            mesh: ["#3a0d0d", "#5c1616", "#9f3535", "#3a0d0d", "#d97e7e", "#ef6a6a", "#9f3535", "#ef6a6a", "#efea55", "#a1dcd4", "#9f3535", "#2a0a0a"],
            numeral: ["#fff6e0", "#efea55"], accent: "#efea55", glow: "#ef6a6a",
        },
    },
    {
        link: "https://neonedu.net/",
        linkLabel: "visit NEON EDU",
        card: {
            title: "NEON EDU\nwebsite",
            footer: "Designed and built the site",
            detail: "ring",
            mesh: REF[2].mesh, numeral: ["#f4eeb6", "#c4c688"], accent: "#f6efc0", glow: "#dacbe9",
        },
    },
    {
        link: "https://skilltrii.vercel.app",
        linkLabel: "visit Skilltrii",
        card: {
            title: "Skilltrii\nskill map app",
            footer: "Hack the Change 2026, UI/UX",
            detail: "wave",
            mesh: ["#011c1b", "#022b2a", "#04463e", "#023530", "#0b5c50", "#13a07f", "#03403b", "#0f8a6e", "#5fe0b5", "#c8ffe9", "#0b5c50", "#011c1b"],
            numeral: ["#c8ffe9", "#5fe0b5"], accent: "#8ef0cc", glow: "#13a07f",
        },
    },
    {
        link: "https://goatacademy.vercel.app",
        linkLabel: "visit GOAT Academy",
        card: {
            title: "GOAT Academy\nfunnel + video skills",
            footer: "Built for an AI course community",
            detail: "cross",
            labels: ["Skool"],
            mesh: ["#1f1301", "#3a2403", "#5c3804", "#2b1a02", "#8a5a06", "#d19412", "#3a2403", "#a86d08", "#ffd45c", "#5c3804", "#2b1a02", "#1f1301"],
            numeral: ["#fff1b8", "#ffe27a"], accent: "#ffe27a", glow: "#d19412",
        },
    },
    {
        link: "https://www.instagram.com/saagii_so/",
        linkLabel: "watch on Instagram",
        card: {
            title: "saagii_so\nfounder content",
            footer: "Reels on building FlowersOS",
            detail: "ring",
            mesh: ["#191816", "#2a1410", "#401510", "#5a1a10", "#7a2414", "#bf3b22", "#2a0f0b", "#bf3b22", "#e0603a", "#f3a07a", "#5a1a10", "#191816"],
            numeral: ["#fff3ea", "#ffb38f"], accent: "#ffb38f", glow: "#bf3b22",
        },
    },
    {
        link: "https://lambda.global/ai/instructor/61",
        linkLabel: "meet the instructor",
        card: {
            title: "AI Instructor\nat Lambda",
            footer: "Content on using AI well",
            detail: "wave",
            mesh: REF[1].mesh, numeral: ["#e2a6ff", "#fff6ff"], accent: "#d9a8ff", glow: "#62bce8",
        },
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
                    className="mt-6 text-[20px] font-body font-light underline underline-offset-4 opacity-80 hover:opacity-100 hover:text-[var(--vermillion)] duration-300 active:scale-[0.98]"
                >
                    {p.linkLabel} <span aria-hidden="true">{">"}</span>
                </a>
            </div>
        </article>
    )
}
