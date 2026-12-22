import type { Config } from "tailwindcss";
export default { content:["./app/**/*.tsx","./components/**/*.tsx"], theme:{extend:{colors:{bg:"var(--bg)",ink:"var(--ink)",mute:"var(--mute)",line:"var(--line)",accent:"var(--accent)"}}} } satisfies Config;
