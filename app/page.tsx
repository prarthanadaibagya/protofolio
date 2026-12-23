import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { links, projects, moreProjects, skills } from "@/lib/data";

const a =
  "underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-20 border-t border-line/70 py-16 md:py-24"
    >
      <Reveal>
        <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            {title}
          </h2>
          <div>{children}</div>
        </div>
      </Reveal>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-5xl px-5">
        {/* Hero Section */}
        <section id="home" className="py-24 md:py-36">
          <Reveal>
            <p className="text-sm font-medium text-accent">Hello, I’m</p>
            <h1 className="mt-2 text-5xl font-bold tracking-tight text-ink md:text-8xl">
              Prarthana Daibagya
            </h1>
            <p className="mt-6 max-w-2xl text-2xl font-medium leading-snug text-ink/90">
              Building software, exploring intelligence, and learning through
              creation.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-mute">
              I’m a Computer Engineering student in Lalitpur, Nepal, interested
              in Artificial Intelligence, Machine Learning and software
              development. I enjoy turning ideas into practical projects.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="rounded-full border border-ink bg-ink px-6 py-3 text-sm font-medium text-bg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                Explore my work
              </a>
              <a
                href="/resume.pdf"
                className="rounded-full border border-line bg-bg/60 px-6 py-3 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-sm"
              >
                View resume
              </a>
              <div className="ml-1 flex items-center gap-5 text-sm font-medium text-mute">
                <a className={a} href={links.github}>
                  GitHub
                </a>
                <a className={a} href={links.linkedin}>
                  LinkedIn
                </a>
              </div>
            </div>
          </Reveal>
        </section>

        {/* About */}
        <Section id="about" title="A little about me">
          <div className="max-w-xl space-y-4 leading-relaxed text-ink/90">
            <p>
              I’m pursuing a Bachelor’s degree in Computer Engineering at
              Kathford International College of Engineering and Management,
              affiliated with Tribhuvan University.
            </p>
            <p>
              My main interests are AI and machine learning, and I also enjoy
              backend, frontend and building complete applications. I learn best
              by building, experimenting and improving.
            </p>
          </div>
        </Section>

        {/* Skills */}
        <Section title="Tools I work with">
          <dl className="divide-y divide-line/70">
            {skills.map(([k, v]) => (
              <div key={k} className="py-4 first:pt-0 last:pb-0">
                <dt className="font-semibold text-ink">{k}</dt>
                <dd className="mt-1 text-mute">{v}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* Projects */}
        <Section id="projects" title="Things I’ve built">
          <div className="space-y-6">
            {projects.map((p) => (
              <article
                key={p.name}
                className="rounded-2xl border border-line/70 bg-bg/60 p-6 transition-all duration-200 hover:border-accent/50 hover:shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {p.category}
                </p>
                <h3 className="mt-1.5 text-2xl font-semibold text-ink">
                  {p.name}
                </h3>
                <p className="mt-2 leading-relaxed text-ink/90">{p.summary}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line bg-bg px-3 py-1 text-xs font-medium text-mute transition-colors hover:border-accent/60 hover:text-accent"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <details className="mt-4">
                  <summary className="cursor-pointer text-sm font-medium text-ink transition-colors hover:text-accent">
                    View details
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-mute">
                    {p.details}
                  </p>
                </details>

                <p className="mt-4 flex flex-wrap gap-5 text-sm font-medium text-mute">
                  <a className={a} href={p.repo}>
                    GitHub repository
                  </a>
                  {p.demo && (
                    <a className={a} href={p.demo}>
                      Live demo
                    </a>
                  )}
                </p>
              </article>
            ))}
          </div>
          <details className="group mt-8">
            <summary className="inline-block cursor-pointer list-none rounded-full border border-line px-6 py-3 text-sm font-medium text-ink hover:border-accent hover:text-accent [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">More projects</span>
              <span className="hidden group-open:inline">Show fewer projects</span>
            </summary>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {moreProjects.map((p) => (
                <li
                  key={p.name}
                  className="rounded-2xl border border-line bg-bg/60 p-4 transition-colors hover:border-accent/50"
                >
                  <a className={`${a} font-medium text-ink`} href={p.repo}>{p.name}</a>
                  <p className="mt-1 text-sm text-mute">{p.summary}</p>
                </li>
              ))}
            </ul>
          </details>
          <p className="mt-6 text-sm font-medium text-mute">
            <a className={a} href={links.github}>
              View all projects
            </a>
          </p>
        </Section>

        {/* Experience */}
        <Section id="experience" title="Experience and activities">
          <div className="rounded-2xl border border-line/70 bg-bg/60 p-5">
            <p className="font-semibold text-ink">
              KATHFEST / KATHFOSS Hackathon
            </p>
            <p className="mt-1 text-mute">
              Participant, Team Lumos. Contributed to CareSphere.
            </p>
          </div>
        </Section>

        {/* Education */}
        <Section id="education" title="Education">
          <div className="rounded-2xl border border-line/70 bg-bg/60 p-5">
            <p className="font-semibold text-ink">
              Bachelor of Engineering in Computer Engineering
            </p>
            <p className="mt-1 text-ink/90">
              Kathford International College of Engineering and Management,
              Tribhuvan University
            </p>
            <p className="mt-1 text-sm text-mute">
              2023–2027, currently in fourth year
            </p>
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" title="Let’s connect">
          <p className="mb-6 max-w-xl leading-relaxed text-mute">
            I’m always interested in connecting with people who enjoy
            technology, building things and exploring new ideas.
          </p>
          <ContactForm />
        </Section>

        {/* Footer */}
        <footer className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line/70 py-8 text-sm text-mute">
          <span>© {new Date().getFullYear()} Prarthana Daibagya</span>
          <a className={a} href={links.github}>
            GitHub
          </a>
          <a className={a} href={links.linkedin}>
            LinkedIn
          </a>
          <a className={a} href="#about">
            About
          </a>
          <a className={a} href="#projects">
            Projects
          </a>
          <a className={a} href="#contact">
            Contact
          </a>
          <a className={`${a} md:ml-auto`} href="#home">
            Back to top
          </a>
        </footer>
      </main>
    </>
  );
}
