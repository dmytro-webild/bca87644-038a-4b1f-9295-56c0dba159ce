import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import LaserFlow from "@/components/showcase/LaserFlow";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type HeroShapeSplitProps = {
  tag?: string;
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  scrollLabel?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const RollLink = ({ text, href, show, delay }: Button & { show: boolean; delay: number }) => {
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const letters = Array.from(text);
  return (
    <motion.a
      href={href}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={show ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: slow, ease, delay }}
      className="btn-link group w-full max-w-[15.5rem] justify-between gap-[1rem] border-b border-white/30 text-[#eef0f3] py-[0.75rem] lg:w-[12.75rem] lg:py-[0.5rem]"
    >
      <div className="relative min-w-0 overflow-hidden">
        <p className="sr-only">{text}</p>
        <div aria-hidden="true" className="flex">
          {letters.map((char, i) => (
            <div
              key={i}
              style={{ transitionDelay: `${i * 0.015}s` }}
              className="relative whitespace-pre transition-transform duration-[450ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-full motion-reduce:transition-none text-white"
            >
              {char}
              <div className="absolute left-0 top-full text-[#8ea5f2]">{char}</div>
            </div>
          ))}
        </div>
      </div>
      <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" className="size-[0.75rem] shrink-0 text-white transition-transform duration-[450ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-[2px] group-hover:translate-x-[2px]">
        <path d="M2.5 9.5l7-7M3.5 2.5h6v6" stroke="currentColor" strokeWidth="1" />
      </svg>
    </motion.a>
  );
};

const HeroShapeSplit = ({
  tag = "00 / Intro",
  title = "Websites That Win Clients.",
  description = "Premium websites for US small businesses. Built in 48 hours. Love it or pay nothing.",
  primaryButton = { text: "Start Your Project", href: "#pricing" },
  secondaryButton = { text: "Let's Talk", href: "#contact" },
  scrollLabel = "Scroll to discover",
  introDelay = 0,
  ariaLabel,
  className,
}: HeroShapeSplitProps) => {
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const [go, setGo] = useState(introDelay <= 0);
  const tagChars = Array.from(tag);
  const words = title.trim().split(/\s+/).filter(Boolean);

  useEffect(() => {
    if (go) return;
    const start = () => setGo(true);
    const fallback = window.setTimeout(start, (introDelay + 1.5) * 1000);
    window.addEventListener("kit:intro", start);
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("kit:intro", start);
    };
  }, [go, introDelay]);

  return (
    <section
      aria-label={ariaLabel ?? "Intro"}
      className={cn("relative overflow-x-clip bg-[#020305] text-[#eef0f3] py-12 lg:py-16", className)}
    >
      <div className="relative mx-auto flex min-h-[90svh] w-[var(--container)] flex-col justify-center pb-[clamp(3rem,8svh,5rem)] pt-[clamp(5.5rem,12svh,8rem)]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Hero Left Content */}
          <div className="relative z-10 flex flex-col items-start lg:col-span-5">
            <div className="flex items-center gap-[0.875rem] font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-[#8ea5f2]">
              <p className="sr-only">{tag}</p>
              <div aria-hidden="true" className="flex whitespace-nowrap">
                {tagChars.map((char, i) => (
                  <motion.div
                    key={i}
                    initial={reduce ? false : { opacity: 0 }}
                    animate={go ? { opacity: 1 } : undefined}
                    transition={{ duration: 0.01, delay: i * 0.02 }}
                    className="whitespace-pre"
                  >
                    {char}
                  </motion.div>
                ))}
              </div>
            </div>

            <h1
              aria-label={title}
              className="mt-[1.75rem] text-balance text-[length:calc(var(--text-h1)*0.85)] font-[family-name:var(--font-heading)] leading-[1] tracking-[-0.05em] text-[#eef0f3] lg:mt-[2.25rem]"
            >
              {words.map((word, i) => (
                <div key={i} aria-hidden="true" className="mr-[0.24em] inline-block overflow-hidden align-top pt-[0.08em] -mt-[0.08em] pb-[0.15em] -mb-[0.15em] last:mr-0">
                  <motion.div
                    initial={reduce ? false : { y: "110%" }}
                    animate={go ? { y: "0%" } : undefined}
                    transition={{ duration: slow, ease, delay: 0.3 + i * 0.04 }}
                  >
                    {word}
                  </motion.div>
                </div>
              ))}
            </h1>

            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={go ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: slow, ease, delay: 0.12 }}
                className="mt-[1.25rem] max-w-[32rem] text-balance text-[length:var(--text-body)] leading-[1.5] tracking-[-0.025em] text-[#a0a8b8] lg:mt-[1.5rem]"
              >
                {description}
              </motion.p>
            )}

            {(primaryButton || secondaryButton) && (
              <div className="mt-[1.75rem] flex w-full flex-col lg:mt-[2.25rem] lg:flex-row lg:flex-wrap lg:gap-x-[1.5rem] lg:gap-y-[1rem]">
                {primaryButton && <RollLink {...primaryButton} show={go} delay={0.2} />}
                {secondaryButton && <RollLink {...secondaryButton} show={go} delay={0.26} />}
              </div>
            )}
          </div>

          {/* Hero Dashboard surface wrapped with LaserFlow */}
          <div className="lg:col-span-7">
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={go ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: slow, ease, delay: 0.4 }}
            >
              <LaserFlow
                color="var(--background-accent)"
                beam={0.55}
                fog={1}
                followPointer={true}
                className="w-full"
                surfaceClassName="rounded-2xl border border-white/10 bg-[#06080e]/95 p-6 lg:p-8 backdrop-blur-xl shadow-2xl"
              >
                {/* Dashboard content */}
                <div className="flex flex-col gap-5">
                  {/* Dashboard Header Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20 border border-accent/40 text-accent font-bold">
                        Δ
                      </div>
                      <div>
                        <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">Delta Studio Engine</h3>
                        <p className="font-mono text-[10px] text-white/50">Mobile First • 48h Delivery</p>
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live Build System
                    </div>
                  </div>

                  {/* Visual Live Mobile Preview Banner */}
                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black/60 p-3">
                    <div className="flex items-center gap-4">
                      <div className="relative h-24 w-36 shrink-0 overflow-hidden rounded-lg border border-white/10">
                        <img
                          src="https://img.b2bpic.net/free-photo/young-builder-woman-construction-uniform-safety-helmet-showing-smartphone-pointing-with-index-finger-it-smiling-cheerfully-standing-orange-wall_141793-62248.jpg"
                          alt="Young builder woman in construction uniform and safety helmet showing smartphone pointing with index finger at it smilin"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        <span className="absolute bottom-1 left-1.5 font-mono text-[9px] font-medium text-emerald-400">
                          ✓ Live Preview
                        </span>
                      </div>
                      <div className="flex flex-col justify-center">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-accent font-semibold">Client Site Build</span>
                        <h4 className="font-[family-name:var(--font-heading)] text-sm font-semibold text-white">High-Converting Mobile Layouts</h4>
                        <p className="mt-1 font-mono text-[10px] text-white/60">Engineered for immediate calls & estimate requests</p>
                      </div>
                    </div>
                  </div>

                  {/* Dashboard Key Metrics */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-left">
                      <p className="font-mono text-[10px] uppercase text-white/50">Guarantee</p>
                      <p className="mt-1 font-mono text-lg font-bold text-white">100%</p>
                      <p className="text-[10px] text-white/60">Risk-free</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-left">
                      <p className="font-mono text-[10px] uppercase text-white/50">Turnaround</p>
                      <p className="mt-1 font-mono text-lg font-bold text-white">48h</p>
                      <p className="text-[10px] text-white/60">Speed build</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-left">
                      <p className="font-mono text-[10px] uppercase text-white/50">Flat Rate</p>
                      <p className="mt-1 font-mono text-lg font-bold text-white">$750</p>
                      <p className="text-[10px] text-white/60">No hidden fees</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-left">
                      <p className="font-mono text-[10px] uppercase text-white/50">Upfront</p>
                      <p className="mt-1 font-mono text-lg font-bold text-white">$0</p>
                      <p className="text-[10px] text-white/60">Pay after launch</p>
                    </div>
                  </div>

                  {/* Dashboard Services List Preview */}
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white/80">
                        Target Service Industries
                      </span>
                      <span className="font-mono text-[10px] text-accent">Optimized For Calls</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono text-white/80 sm:grid-cols-3">
                      <div className="flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-1.5 border border-white/5">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        Plumbers
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-1.5 border border-white/5">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        Roofers
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-1.5 border border-white/5">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        HVAC & Electric
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-1.5 border border-white/5">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        Landscapers
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-1.5 border border-white/5">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        Contractors
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-accent/20 px-2.5 py-1.5 border border-accent/40 text-white font-semibold">
                        ✦ Mobile First
                      </div>
                    </div>
                  </div>
                </div>
              </LaserFlow>
            </motion.div>
          </div>
        </div>

        {scrollLabel && (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={go ? { opacity: 1 } : undefined}
            transition={{ duration: slow, ease, delay: 0.5 }}
            className="mt-12 hidden items-center gap-[0.75rem] font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-white/40 lg:flex"
          >
            <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" className="size-[0.75rem]">
              <path d="M6 1.5v9M2.5 7L6 10.5 9.5 7" stroke="currentColor" strokeWidth="1" />
            </svg>
            <p className="whitespace-nowrap">{scrollLabel}</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default HeroShapeSplit;
