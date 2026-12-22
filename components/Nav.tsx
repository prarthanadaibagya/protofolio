"use client";
import {useEffect,useState} from "react";
import {Menu,Moon,Sun,X} from "lucide-react";
const ids=["home","about","projects","experience","education","contact"];
export default function Nav(){
 const [active,setActive]=useState("home"),[open,setOpen]=useState(false);
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(e.target.id)),{rootMargin:"-40% 0px -55% 0px"});
  ids.forEach(i=>{const el=document.getElementById(i);if(el)o.observe(el)});return()=>o.disconnect()},[]);
 const toggle=()=>{const d=document.documentElement.classList.toggle("dark");try{localStorage.theme=d?"dark":"light"}catch{}};
 return <header className="sticky top-0 z-10 border-b border-line bg-bg">
  <nav aria-label="Main" className="mx-auto flex max-w-5xl flex-wrap items-center justify-between px-5 py-3">
   <a href="#home" className="font-bold">PD.</a>
   <div className="flex items-center gap-2 md:order-3">
    <button onClick={toggle} aria-label="Toggle theme" className="p-2"><Sun size={18} className="hidden dark:block"/><Moon size={18} className="dark:hidden"/></button>
    <button onClick={()=>setOpen(!open)} aria-label="Menu" aria-expanded={open} className="p-2 md:hidden">{open?<X size={20}/>:<Menu size={20}/>}</button>
   </div>
   <ul className={`${open?"flex":"hidden"} w-full flex-col md:ml-auto md:mr-4 md:flex md:w-auto md:flex-row md:gap-6`}>
    {ids.map(i=><li key={i}><a href={`#${i}`} onClick={()=>setOpen(false)} aria-current={active===i?"location":undefined} className={`block py-2 text-sm capitalize hover:text-accent ${active===i?"text-accent":"text-mute"}`}>{i}</a></li>)}
   </ul>
  </nav></header>;
}
