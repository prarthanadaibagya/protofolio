"use client";
import {links} from "@/lib/data";
export default function ContactForm(){
 // To send from the site later, replace this with a POST to an API route (e.g. Resend).
 const send=(e:React.FormEvent<HTMLFormElement>)=>{e.preventDefault();const f=new FormData(e.currentTarget);
  location.href=`mailto:${links.email}?subject=${encodeURIComponent(String(f.get("subject")))}&body=${encodeURIComponent(`${f.get("message")}\n\n${f.get("name")} (${f.get("email")})`)}`};
 const box="mt-1 w-full border border-line bg-transparent p-3";
 return <form onSubmit={send} className="grid gap-4">
  {["name","email","subject"].map(n=><label key={n} className="text-sm capitalize">{n}<input name={n} type={n==="email"?"email":"text"} required className={box}/></label>)}
  <label className="text-sm">Message<textarea name="message" rows={5} required className={box}/></label>
  <button className="justify-self-start bg-ink px-5 py-3 text-bg">Open in email app</button>
  <p className="text-sm text-mute">This opens a draft in your email app. Nothing is sent until you send it there.</p>
 </form>;
}
