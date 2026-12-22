"use client";
import {motion,MotionConfig} from "framer-motion";
export default function Reveal({children}:{children:React.ReactNode}){
 return <MotionConfig reducedMotion="user"><motion.div initial={{y:14}} whileInView={{y:0}} viewport={{once:true}} transition={{duration:.5}}>{children}</motion.div></MotionConfig>;
}
