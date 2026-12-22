import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import {links,projects,skills} from "@/lib/data";
const a="underline underline-offset-4 hover:text-accent";
function Section({id,title,children}:{id?:string;title:string;children:React.ReactNode}){
 return <section id={id} className="border-t border-line py-16 md:py-24"><Reveal><div className="grid gap-8 md:grid-cols-[1fr_2fr]"><h2 className="text-2xl font-semibold tracking-tight">{title}</h2><div>{children}</div></div></Reveal></section>;
}
export default function Page(){
 return <><Nav/><main className="mx-auto max-w-5xl px-5">
  <section id="home" className="py-24 md:py-36"><Reveal>
   <p className="text-mute">Hello, I’m</p>
   <h1 className="mt-2 text-5xl font-bold tracking-tighter md:text-8xl">Prarthana Daibagya</h1>
   <p className="mt-6 max-w-2xl text-2xl">Building software, exploring intelligence, and learning through creation.</p>
   <p className="mt-4 max-w-xl text-mute">I’m a Computer Engineering student in Lalitpur, Nepal, interested in Artificial Intelligence, Machine Learning and software development. I enjoy turning ideas into practical projects.</p>
   <div className="mt-8 flex flex-wrap items-center gap-5"><a href="#projects" className="border border-ink bg-ink px-5 py-3 text-bg transition-transform duration-300 hover:-translate-y-0.5">Explore my work</a>
   <a href="/resume.pdf" className="border border-ink bg-ink px-5 py-3 text-bg transition-transform duration-300 hover:-translate-y-0.5">View resume</a><a className={a} href={links.github}>GitHub</a><a className={a} href={links.linkedin}>LinkedIn</a></div>
  </Reveal></section>
  <Section id="about" title="A little about me"><div className="max-w-xl space-y-4">
   <p>I’m pursuing a Bachelor’s degree in Computer Engineering at Kathford International College of Engineering and Management, affiliated with Tribhuvan University.</p>
   <p>My main interests are AI and machine learning, and I also enjoy backend, frontend and building complete applications. I learn best by building, experimenting and improving.</p></div></Section>
  <Section title="Tools I work with"><dl>{skills.map(([k,v])=><div key={k} className="border-b border-line py-4 first:pt-0"><dt className="font-semibold">{k}</dt><dd className="mt-1 text-mute">{v}</dd></div>)}</dl></Section>
  <Section id="projects" title="Things I’ve built">{projects.map(p=><article key={p.name} className="border-b border-line pb-8 pt-8 first:pt-0">
    <p className="text-sm text-accent">{p.category}</p><h3 className="mt-1 text-2xl font-semibold">{p.name}</h3><p className="mt-2">{p.summary}</p>
    <p className="mt-2 text-sm text-mute">{p.stack.join(", ")}</p>
    <details className="mt-3"><summary className="cursor-pointer">View details</summary><p className="mt-2 text-mute">{p.details}</p></details>
    <p className="mt-3 flex gap-4"><a className={a} href={p.repo}>GitHub repository</a>{p.demo&&<a className={a} href={p.demo}>Live demo</a>}</p></article>)}
   <p className="mt-6"><a className={a} href={links.github}>View all projects</a></p></Section>
  <Section id="experience" title="Experience and activities"><p className="font-semibold">KATHFEST / KATHFOSS Hackathon</p><p className="text-mute">Participant, Team Lumos. Contributed to CareSphere.</p></Section>
  <Section id="education" title="Education"><p className="font-semibold">Bachelor of Engineering in Computer Engineering</p><p>Kathford International College of Engineering and Management, Tribhuvan University</p><p className="text-mute">2023–2027, currently in fourth year</p></Section>
  <Section id="contact" title="Let’s connect"><p className="mb-6 max-w-xl">I’m always interested in connecting with people who enjoy technology, building things and exploring new ideas.</p><ContactForm/></Section>
  <footer className="flex flex-wrap gap-5 border-t border-line py-8 text-sm"><span>© {new Date().getFullYear()} Prarthana Daibagya</span><a className={a} href={links.github}>GitHub</a><a className={a} href={links.linkedin}>LinkedIn</a><a className={a} href="#about">About</a><a className={a} href="#projects">Projects</a><a className={a} href="#contact">Contact</a><a className={a} href="#home">Back to top</a></footer>
 </main></>;
}
