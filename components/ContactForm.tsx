"use client";
import { links } from "@/lib/data";

export default function ContactForm() {
  // To send from the site later, replace this with a POST to an API route (e.g. Resend).
  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    location.href = `mailto:${links.email}?subject=${encodeURIComponent(
      String(f.get("subject"))
    )}&body=${encodeURIComponent(
      `${f.get("message")}\n\n${f.get("name")} (${f.get("email")})`
    )}`;
  };

  const box =
    "mt-1.5 w-full rounded-2xl border border-line bg-bg/60 px-4 py-3 text-ink placeholder:text-mute/60 transition-all duration-200 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

  return (
    <form onSubmit={send} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-ink">
          Name
          <input
            name="name"
            type="text"
            placeholder="Your name"
            required
            className={box}
          />
        </label>
        <label className="text-sm font-medium text-ink">
          Email
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            required
            className={box}
          />
        </label>
      </div>

      <label className="text-sm font-medium text-ink">
        Subject
        <input
          name="subject"
          type="text"
          placeholder="What's this about?"
          required
          className={box}
        />
      </label>

      <label className="text-sm font-medium text-ink">
        Message
        <textarea
          name="message"
          rows={5}
          placeholder="Say hi or tell me about a project..."
          required
          className={`${box} resize-y`}
        />
      </label>

      <div className="mt-1 flex flex-wrap items-center gap-4">
        <button className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          Open in email app
        </button>
        <p className="text-xs text-mute">
          This opens a draft in your email app. Nothing is sent until you send it there.
        </p>
      </div>
    </form>
  );
}
