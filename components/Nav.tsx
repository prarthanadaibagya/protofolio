"use client";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

const ids = ["home", "about", "projects", "experience", "education", "contact"];

export default function Nav() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const o = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((i) => {
      const el = document.getElementById(i);
      if (el) o.observe(el);
    });
    return () => o.disconnect();
  }, []);

  const toggle = () => {
    const d = document.documentElement.classList.toggle("dark");
    try {
      localStorage.theme = d ? "dark" : "light";
    } catch {}
  };

  return (
    <header className="sticky top-0 z-20 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-between px-5 py-3.5"
      >
        {/* Brand Logo with cute periwinkle dot */}
        <a
          href="#home"
          className="text-xl font-bold tracking-tight text-ink transition-transform duration-200 hover:scale-105"
        >
          PD<span className="text-accent">.</span>
        </a>

        {/* Theme & Mobile Menu Buttons */}
        <div className="flex items-center gap-2 md:order-3">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="rounded-full border border-line bg-bg/50 p-2 text-mute transition-all duration-200 hover:border-accent hover:text-accent hover:shadow-sm"
          >
            <Sun size={18} className="hidden dark:block" />
            <Moon size={18} className="dark:hidden" />
          </button>

          <button
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
            className="rounded-full border border-line bg-bg/50 p-2 text-ink transition-colors hover:border-accent hover:text-accent md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Nav Links with soft pill active state */}
        <ul
          className={`${
            open ? "mt-3 flex border-t border-line/70 pt-3" : "hidden"
          } w-full flex-col gap-1 md:ml-auto md:mr-4 md:mt-0 md:flex md:w-auto md:flex-row md:items-center md:gap-1.5 md:border-none md:pt-0`}
        >
          {ids.map((i) => {
            const isActive = active === i;
            return (
              <li key={i}>
                <a
                  href={`#${i}`}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={`block rounded-full px-3.5 py-1.5 text-sm font-medium capitalize transition-all duration-200 ${
                    isActive
                      ? "bg-accent/15 text-accent"
                      : "text-mute hover:bg-line/50 hover:text-ink"
                  }`}
                >
                  {i}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
