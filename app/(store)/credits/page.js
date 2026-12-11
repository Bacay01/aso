import { BackButton } from "@/components/ui";
import { credits } from "@/lib/photos";

export const metadata = { title: "Photo credits — ÀṢỌ" };

export default function Credits() {
  return (
    <main className="min-h-dvh bg-paper px-6 pb-12 pt-14 text-ink sm:px-10 md:pt-20">
      <div className="mx-auto max-w-2xl">
      <BackButton />
      <h1 className="mt-6 text-[28px] font-semibold tracking-tight md:text-4xl">Photo credits</h1>
      <p className="mt-2 text-sm text-muted">Real photos from Pexels and Unsplash, used under their free licences. Thank you to every photographer.</p>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {credits.map((c) => (
          <li key={c.url}>
            <a href={c.url} target="_blank" rel="noreferrer" className="flex items-baseline justify-between gap-4 py-3.5 text-sm hover:bg-mist">
              <span className="text-muted">{c.what}</span>
              <span className="text-right font-medium">
                {c.by} <span className="font-normal text-muted">· {c.site}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-muted">
        The Fit Room’s 3D body and its shape controls come from{" "}
        <a href="https://github.com/makehumancommunity/makehuman" target="_blank" rel="noreferrer" className="text-ink underline underline-offset-4">
          MakeHuman
        </a>{" "}
        (CC0). The hero models were cut out of the photos above with ordinary image processing.
      </p>
      </div>
    </main>
  );
}
