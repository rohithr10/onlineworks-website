"use client";
import { useRef, type ComponentType, type ReactNode } from "react";
import type { LucideProps } from "lucide-react";
import type { Chapter } from "@/content/site";
import { useChapterTimeline, type BuildVisual } from "@/animation/useChapterTimeline";

type Props = {
  chapter: Chapter;
  icons: [ComponentType<LucideProps>, ComponentType<LucideProps>];
  build: BuildVisual;
  arrangement: "visual-right" | "visual-left" | "visual-center";
  tone: "light" | "slate" | "mist";
  z: string;
  first?: boolean;
  backdrop?: ReactNode;
  children: ReactNode;
};

const tones = {
  light: { panel: "bg-soft text-ink on-light", muted: "text-[#4d5c73]", icon: "text-electric", bar: "bg-electric", rule: "bg-ink/12" },
  slate: { panel: "bg-slate text-soft", muted: "text-[#d3deec]", icon: "text-warm", bar: "bg-warm", rule: "bg-white/20" },
  mist: { panel: "bg-mist text-ink on-light", muted: "text-[#46556c]", icon: "text-slate", bar: "bg-slate", rule: "bg-ink/14" },
};

function Heading({ text }: { text: string }) {
  return (
    <h3 aria-label={text} className="display text-chapter">
      {text.split(" ").map((word, w) => (
        <span key={w} aria-hidden className="-my-[0.14em] mr-[0.22em] inline-flex overflow-clip py-[0.14em] last:mr-0">
          {[...word].map((c, i) => <span key={i} data-letter className="inline-block">{c}</span>)}
        </span>
      ))}
    </h3>
  );
}

export function ServiceChapter({ chapter, icons, build, arrangement, tone, z, first, backdrop, children }: Props) {
  const root = useRef<HTMLElement>(null);
  useChapterTimeline(root, build);
  const t = tones[tone];
  const center = arrangement === "visual-center";

  const service = (i: 0 | 1) => {
    const Icon = icons[i];
    const s = chapter.services[i];
    return (
      <li key={s.name} data-support>
        <div data-service>
          <div className={`relative mb-5 h-px ${t.rule}`}><div data-bar className={`absolute inset-x-0 -top-px h-0.5 origin-left ${t.bar}`} /></div>
          <div className="flex gap-4">
            <Icon aria-hidden strokeWidth={1.75} className={`mt-0.5 size-6 shrink-0 ${t.icon}`} />
            <div>
              <h4 className="text-[1.15rem] font-semibold leading-tight tracking-[-0.025em]">{s.name}</h4>
              <p className={`mt-1.5 text-[0.95rem] leading-snug ${t.muted}`}>{s.text}</p>
            </div>
          </div>
        </div>
      </li>
    );
  };

  return (
    <section
      ref={root}
      id={chapter.id}
      className={`relative -mt-8 stage:h-[340vh] ${first ? "stage:-mt-10" : "stage:-mt-[100vh]"} ${z}`}
    >
      <div data-panel className={`relative overflow-clip rounded-t-[2rem] stage:sticky stage:top-0 stage:h-screen stage:rounded-t-[3rem] ${t.panel}`}>
        {backdrop}
        {center ? (
          <div className="shell relative flex h-full flex-col gap-8 pb-24 pt-20 stage:gap-0 stage:pb-10 stage:pt-[clamp(5.5rem,11vh,7.5rem)]">
            <div className="stage:text-center">
              <Heading text={chapter.title} />
              <p data-support className={`mt-4 text-lede ${t.muted}`}>{chapter.line}</p>
            </div>
            <div className="contents stage:grid stage:min-h-0 stage:grow stage:grid-cols-[minmax(11rem,1fr)_minmax(0,min(53rem,108vh))_minmax(11rem,1fr)] stage:items-center stage:gap-[clamp(1.5rem,3vw,3.5rem)]">
              <ul className="order-2 stage:order-none">{service(0)}</ul>
              <div data-visual className="order-1 stage:order-none">{children}</div>
              <ul className="order-3 stage:order-none">{service(1)}</ul>
            </div>
          </div>
        ) : (
          <div className={`shell relative grid h-full items-center gap-10 pb-24 pt-20 stage:gap-[clamp(2rem,5vw,6rem)] stage:pb-8 stage:pt-24 ${arrangement === "visual-left" ? "stage:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]" : "stage:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]"}`}>
            <div className={arrangement === "visual-left" ? "stage:order-2" : ""}>
              <Heading text={chapter.title} />
              <p data-support className={`mt-4 text-lede ${t.muted}`}>{chapter.line}</p>
              <ul className="mt-10 space-y-8 stage:mt-[clamp(2rem,6vh,4rem)]">{service(0)}{service(1)}</ul>
            </div>
            <div data-visual className="mx-auto w-full max-w-[36rem] stage:max-w-[min(46rem,82vh)]">{children}</div>
          </div>
        )}
      </div>
    </section>
  );
}
