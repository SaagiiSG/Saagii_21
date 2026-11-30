import React from 'react'
import InstaIcon from "../assets/instagram-logo.svg"
import GitIcon from "../assets/github.svg"
import LinkedInIcon from "../assets/linkedin.svg"
import {motion, useInView, useAnimation} from 'framer-motion'
import { useEffect , useRef} from "react";

export default function SocialIcons(){
    const ref = useRef(null)
    const isInView = useInView(ref)

    const mainControls = useAnimation()
    useEffect(()=>{
        if(isInView){
            mainControls.start("visible")
        }
    },[isInView])
    // hidden below md by CSS, so the desktop variants are safe everywhere (no window on the server)
    const boxVariants = {
        hidden:{opacity:0, x:-100},
        visible:{opacity:1, x:0}
    };
    return(
        <motion.section 
        ref={ref}
        variants={boxVariants}
        initial={"hidden"}
        animate={mainControls}
        transition={{duration:0.8,}}
        className='hidden md:flex flex-col md:gap-[32px] fixed md:bottom-[56px] md:left-[72px] 2xl:left-[96px] 2xl:bottom-[106px] [&>a>img]:w-[28px] 2xl:[&>a>img]:w-[32px] 2xl:gap-[72px]'>
            <motion.a href='https://www.instagram.com/saagii_21/' whileHover={{x:4, y:-4, opacity:1}} animate={{ y: [0, -5, 0], x:[0, 3, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}><img src={InstaIcon.src} alt="Instagram" className='md:w-[28px] hover:scale-105 duration-100 hover:duration-100 hover:fill-slate-500' /></motion.a>
            <motion.a href='https://github.com/SaagiiSG' animate={{ y: [0, -5, 0], x:[0, -3, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} whileHover={{x:4, y:-4, opacity:1}}><img src={GitIcon.src} alt="GitHub" className='md:w-[28px] hover:scale-105 duration-100 hover:duration-100 hover:fill-slate-500'/></motion.a >
            <motion.a href='https://www.linkedin.com/in/saran-ochir-s-96265931b/' animate={{ y: [0, -5, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} whileHover={{x:4, y:-4, opacity:1}}><img src={LinkedInIcon.src} alt="LinkedIn" className='md:w-[28px] hover:scale-105 duration-100 hover:duration-100 hover:fill-slate-500' /></motion.a >
        </motion.section>
    )
}