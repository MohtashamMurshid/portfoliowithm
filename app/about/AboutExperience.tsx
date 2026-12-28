"use client";

import Image from "@/components/PortfolioImage";
import CirclingElements from "@/components/fancy/blocks/circling-elements";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, type Variants } from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import styles from "./about.module.css";

const journeyPath =
  "M70 110 C170 70 250 150 335 160 C430 172 430 55 545 75 C660 92 790 135 760 220 C730 295 620 315 535 270 C440 220 360 170 270 225 C185 275 210 340 315 315 C390 295 390 365 485 350 C580 335 640 350 720 350";

const milestones = [
  { label: "Mar 2023 Computer science", x: 145, y: 103 },
  { label: "2024 AI research", x: 335, y: 160 },
  { label: "2025 CitySage internship", x: 545, y: 75 },
  { label: "2025 Open source", x: 760, y: 220 },
  { label: "2026 getdesign", x: 535, y: 270 },
  { label: "2026 Oikina", x: 315, y: 315 },
];

const entranceDelay = {
  mat: 0.02,
  notebook: 0.14,
  pen: 0.26,
} as const;

const personalPhotos = [
  {
    src: "/about/high-valley-mountains.jpg",
    alt: "A snow-dusted mountain above a high valley",
  },
  {
    src: "/about/mountain-lake.jpg",
    alt: "A blue lake below a range of snow-capped mountains",
  },
  {
    src: "/about/mountain-sand-walk.jpg",
    alt: "Mohtasham walking across sand beneath a blue mountain sky",
  },
  {
    src: "/about/mountain-portrait.jpg",
    alt: "Mohtasham standing alone in front of a mountain slope",
  },
  {
    src: "/about/cloudy-mountain-river-portrait.jpg",
    alt: "A turquoise river beneath storm clouds and distant mountains",
  },
  {
    src: "/about/mountain-river.jpg",
    alt: "A river running below a forest and snow-covered mountains",
  },
  {
    src: "/about/skiing-snowy-mountains.jpg",
    alt: "A skier crossing a sunlit slope beneath snowy mountains",
  },
  {
    src: "/about/misty-mountain-forest-portrait.jpg",
    alt: "Mist drifting through a green mountain forest",
  },
  {
    src: "/about/forest-city-tower-portrait.jpg",
    alt: "A planted high-rise curving into the Kuala Lumpur sky",
  },
] as const;

const photoRotations = ["-6deg", "5deg", "-2deg"] as const;

const photoSlideVariants: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    rotate: direction > 0 ? 16 : -16,
    scale: 0.78,
    x: direction > 0 ? "72%" : "-72%",
    y: 84,
  }),
  exit: (direction: number) => ({
    opacity: 0,
    rotate: direction > 0 ? -16 : 16,
    scale: 0.78,
    x: direction > 0 ? "-72%" : "72%",
    y: 84,
  }),
};

const reducedPhotoSlideVariants: Variants = {
  enter: { opacity: 0 },
  exit: { opacity: 0 },
};

function DraggableAsset({
  children,
  className,
  delay = 0,
  label,
}: {
  children: ReactNode;
  className: string;
  delay?: number;
  label: string;
}) {
  const reduceMotion = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const cleanupDrag = useRef<(() => void) | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => () => cleanupDrag.current?.(), []);

  function handlePointerDown(event: PointerEvent<HTMLElement>) {
    if (event.button !== 0) return;
    event.preventDefault();
    cleanupDrag.current?.();
    const origin = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      x: x.get(),
      y: y.get(),
    };

    function handlePointerMove(moveEvent: globalThis.PointerEvent) {
      x.set(origin.x + moveEvent.clientX - origin.pointerX);
      y.set(origin.y + moveEvent.clientY - origin.pointerY);
    }

    function finishDrag() {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", finishDrag);
      window.removeEventListener("pointercancel", finishDrag);
      cleanupDrag.current = null;
      setIsDragging(false);
    }

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", finishDrag);
    window.addEventListener("pointercancel", finishDrag);
    cleanupDrag.current = finishDrag;
    setIsDragging(true);
  }

  return (
    <motion.figure
      aria-label={`${label}, draggable`}
      className={`${styles.draggable} ${isDragging ? styles.dragging : ""} ${className}`}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      onPointerDown={handlePointerDown}
      style={{ x, y }}
      transition={{
        delay: reduceMotion ? 0 : delay,
        duration: reduceMotion ? 0 : 0.62,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.figure>
  );
}

function JourneyGraph({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.section
      className={styles.journey}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: reducedMotion ? 0 : 0.7 }}
      aria-labelledby="journey-title"
    >
      <div className={styles.journeyHeading}>
        <p>How I got here</p>
        <span>Kashmir to Kuala Lumpur.</span>
      </div>
      <svg viewBox="0 0 850 420" role="img" aria-labelledby="journey-title journey-description">
        <title id="journey-title">My journey so far</title>
        <desc id="journey-description">
          A winding animated path through computer science, AI research, a CitySage
          internship, open-source work, getdesign, and Oikina.
        </desc>
        <motion.path
          className={styles.journeyPath}
          d={journeyPath}
          initial={reducedMotion ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reducedMotion ? 0 : 2.2, ease: "easeInOut" }}
        />
        {milestones.map((milestone, index) => (
          <motion.g
            className={styles.milestone}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.7 }}
            key={milestone.label}
            style={{ transformOrigin: `${milestone.x}px ${milestone.y}px` }}
            transition={{ delay: reducedMotion ? 0 : 0.35 + index * 0.22, duration: 0.4 }}
            viewport={{ once: true, amount: 0.3 }}
            whileInView={{ opacity: 1, scale: 1 }}
          >
            <line x1={milestone.x - 5} y1={milestone.y - 5} x2={milestone.x + 5} y2={milestone.y + 5} />
            <line x1={milestone.x + 5} y1={milestone.y - 5} x2={milestone.x - 5} y2={milestone.y + 5} />
            <text x={milestone.x + 10} y={milestone.y - 12}>{milestone.label}</text>
          </motion.g>
        ))}
        <g className={styles.nowMarker}>
          <line x1="720" y1="350" x2="720" y2="319" />
          <path d="M720 319 L746 328 L720 337 Z" />
          <text x="700" y="382">Now, still tinkering</text>
        </g>
        {reducedMotion ? null : (
          <circle className={styles.traveller} cx="0" cy="0" r="5">
            <animateMotion dur="11s" path={journeyPath} repeatCount="indefinite" />
          </circle>
        )}
      </svg>
    </motion.section>
  );
}

function PersonalPhotoGallery() {
  const [activePhoto, setActivePhoto] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState(1);
  const reduceMotion = usePrefersReducedMotion();
  const activePhotoIndex = activePhoto ?? 0;
  const selectedPhoto = activePhoto === null ? null : personalPhotos[activePhoto];

  useEffect(() => {
    if (activePhoto === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActivePhoto(null);
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSlideDirection(-1);
        setActivePhoto((current) =>
          current === null
            ? 0
            : (current - 1 + personalPhotos.length) % personalPhotos.length,
        );
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setSlideDirection(1);
        setActivePhoto((current) =>
          current === null ? 0 : (current + 1) % personalPhotos.length,
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePhoto]);

  function showRelativePhoto(offset: number) {
    setSlideDirection(offset < 0 ? -1 : 1);
    setActivePhoto((current) =>
      current === null
        ? 0
        : (current + offset + personalPhotos.length) % personalPhotos.length,
    );
  }

  const lightbox = selectedPhoto ? (
    <div
      aria-label="Enlarged personal photograph"
      aria-modal="true"
      className={styles.lightbox}
      onClick={() => setActivePhoto(null)}
      role="dialog"
    >
      <button
        aria-label="Close enlarged photograph"
        autoFocus
        className={styles.lightboxClose}
        onClick={() => setActivePhoto(null)}
        type="button"
      >
        &times;
      </button>
      <div className={styles.lightboxStage} onClick={(event) => event.stopPropagation()}>
        <button
          aria-label="View previous photograph"
          className={`${styles.lightboxNav} ${styles.lightboxPrevious}`}
          onClick={() => showRelativePhoto(-1)}
          type="button"
        >
          &larr;
        </button>
        <div aria-live="polite" className={styles.lightboxCardStack}>
          <AnimatePresence custom={slideDirection} initial={false} mode="sync">
            <motion.figure
              animate={{
                opacity: 1,
                rotate: Number.parseFloat(
                  photoRotations[activePhotoIndex % photoRotations.length],
                ),
                scale: 1,
                x: 0,
                y: 0,
              }}
              className={styles.lightboxPolaroid}
              custom={slideDirection}
              drag={reduceMotion ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.16}
              exit="exit"
              initial="enter"
              key={selectedPhoto.src}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 70) {
                  showRelativePhoto(info.offset.x < 0 ? 1 : -1);
                } else if (Math.abs(info.velocity.x) > 500) {
                  showRelativePhoto(info.velocity.x < 0 ? 1 : -1);
                }
              }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { damping: 24, mass: 0.78, stiffness: 210, type: "spring" }
              }
              variants={reduceMotion ? reducedPhotoSlideVariants : photoSlideVariants}
              whileDrag={{ cursor: "grabbing", scale: 0.98 }}
            >
              <div className={styles.lightboxFrame}>
                <Image
                  alt={selectedPhoto.alt}
                  fill
                  loading="eager"
                  sizes="(max-width: 720px) calc(100vw - 44px), 75vw"
                  src={selectedPhoto.src}
                />
              </div>
              <figcaption>
                <p>{selectedPhoto.alt}</p>
                <span>
                  {String(activePhotoIndex + 1).padStart(2, "0")} /{" "}
                  {String(personalPhotos.length).padStart(2, "0")}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <button
          aria-label="View next photograph"
          className={`${styles.lightboxNav} ${styles.lightboxNext}`}
          onClick={() => showRelativePhoto(1)}
          type="button"
        >
          &rarr;
        </button>
      </div>
    </div>
  ) : null;

  return (
    <>
      <div aria-label="Personal photo gallery" className={styles.photoGallery} role="group">
        <div className={styles.galleryStage}>
          <CirclingElements
            className={styles.photoOrbit}
            duration={10}
            easing="linear"
            pauseOnHover
            radius="var(--photo-orbit-radius)"
          >
            {personalPhotos.map((photo, index) => (
              <button
                aria-label={`Enlarge photograph ${index + 1} of ${personalPhotos.length}`}
                className={styles.photoCard}
                key={photo.src}
                onClick={() => {
                  setSlideDirection(1);
                  setActivePhoto(index);
                }}
                type="button"
              >
                <Image
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 720px) 64px, 88px"
                  src={photo.src}
                />
              </button>
            ))}
          </CirclingElements>
        </div>
      </div>
      {lightbox && typeof document !== "undefined"
        ? createPortal(lightbox, document.body)
        : null}
    </>
  );
}

export default function AboutExperience() {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <main className={styles.page}>
      <section className={styles.desk} aria-label="A draggable desk assembled from generated objects">
        <DraggableAsset className={styles.mat} delay={entranceDelay.mat} label="A worn green cutting mat">
          <Image src="/about/cutting-mat.png" alt="" fill priority sizes="(max-width: 720px) 96vw, 42rem" />
        </DraggableAsset>
        <DraggableAsset className={styles.notebook} delay={entranceDelay.notebook} label="An open grid-paper notebook">
          <Image
            src="/about/open-notebook-mohtasham-transparent.png"
            alt=""
            fill
            priority
            sizes="(max-width: 720px) 80vw, 29rem"
          />
          <div className={styles.notebookNote} aria-hidden="true">
            <time dateTime="2026-08-26">26 / 08 / 2026</time>
            <p>Kashmir to Kuala Lumpur.</p>
            <span>Mohtasham</span>
          </div>
        </DraggableAsset>
        <DraggableAsset className={styles.pen} delay={entranceDelay.pen} label="An orange fountain pen">
          <span className={styles.penArt}>
            <Image src="/about/orange-pen.png" alt="" fill sizes="(max-width: 720px) 7.2rem, 13.7rem" />
          </span>
        </DraggableAsset>
      </section>

      <article className={styles.article}>
        <header className={styles.intro}>
          <h1>Hi, I&apos;m Mohtasham.</h1>
          <p className={styles.updated}>Updated Dec 28, 2026</p>
          <blockquote>
            <span aria-hidden="true">&quot;</span>
            My first memory of computers is <em>Microsoft Paint</em> on my dad&apos;s PC.
            <span aria-hidden="true">&quot;</span>
          </blockquote>
        </header>

        <section className={styles.prose} aria-label="About Mohtasham">
          <h2>About me</h2>
          <p className={styles.dropCap}>
            I&apos;m Mohtasham Murshid Madani, an engineer from{" "}
            <Link href="/house">Kashmir</Link>. I am heading to San
            Francisco soon. I tend to describe myself in four parts: founder of{" "}
            <a href="https://oikina.com" target="_blank" rel="noreferrer">
              Oikina
            </a>
            , founding engineer, open-source builder, and{" "}
            <a
              href="https://www.researchgate.net/profile/Mohtasham-Madani"
              target="_blank"
              rel="noreferrer"
            >
              researcher
            </a>
            .
          </p>
          <p>
            Day to day, I&apos;m an engineer. Outside work, I&apos;m usually building{" "}
            <a href="https://oikina.com" target="_blank" rel="noreferrer">
              Oikina
            </a>{" "}
            or one of my{" "}
            <a href="https://github.com/MohtashamMurshid" target="_blank" rel="noreferrer">
              open-source projects
            </a>
            . I&apos;ve always been nerdy about computers and AI. My first Python program
            added two numbers. I later made a simple HTML website. Neither did much, but
            writing something that controlled the computer was enough to pull me into
            programming.
          </p>
        </section>

        <DraggableAsset className={styles.sketches} label="A collage of technical sketches">
          <Image
            src="/about/sketch-collage.png"
            alt=""
            fill
            sizes="(max-width: 720px) calc(100vw - 32px), 42rem"
          />
        </DraggableAsset>

        <section className={styles.prose} aria-label="Background and current work">
          <h2>From Kashmir to Kuala Lumpur</h2>
          <p>
            I was born in 2004 and grew up in Kashmir. I moved to Kuala Lumpur in
            February 2023. I studied computer science at{" "}
            <a
              href="https://university.taylors.edu.my/en/study/discover-taylors/india.html"
              target="_blank"
              rel="noreferrer"
            >
              Taylor&apos;s University
            </a>{" "}
            from March 2023 to March 2026, specialising in artificial intelligence, and
            graduated with first-class honours.
          </p>
          <p>
            I started doing{" "}
            <a
              href="https://www.researchgate.net/profile/Mohtasham-Madani"
              target="_blank"
              rel="noreferrer"
            >
              research
            </a>{" "}
            in my second year, including an early piece about security. In my third year,
            I joined{" "}
            <a href="https://citysage.my" target="_blank" rel="noreferrer">
              CitySage
            </a>{" "}
            as an intern. I returned after graduating and started working there as an AI
            engineer in March 2026.
          </p>
          <p>
            <Link href="/work/archive/bounty">Bounty</Link>, my final-year project, was
            the first time I felt like a real engineer. It was an Expo and Convex mobile
            prototype for posting small paid errands and finding nearby people willing
            to do them. My open-source work became serious soon after. I started{" "}
            <a
              href="https://www.npmjs.com/package/@mohtasham/md-to-docx"
              target="_blank"
              rel="noreferrer"
            >
              md-to-docx
            </a>{" "}
            on 29 March 2025 because I needed editable Word files for my own workflow. I
            began{" "}
            <a href="https://www.getdesign.app" target="_blank" rel="noreferrer">
              getdesign
            </a>{" "}
            shortly before graduating, then started{" "}
            <a href="https://oikina.com" target="_blank" rel="noreferrer">
              Oikina
            </a>{" "}
            in July 2026.
          </p>
          <h2>What I&apos;m doing now</h2>
          <p>
            I joined{" "}
            <a href="https://humeo.com" target="_blank" rel="noreferrer">
              Humeo
            </a>{" "}
            as a Founding Engineer and I am heading to San Francisco soon. Humeo is an
            applied AI lab for creative intelligence in San Francisco. Its first product
            is VideoClaw, a video agent. Most of my own time goes into{" "}
            <a href="https://oikina.com" target="_blank" rel="noreferrer">
              Oikina
            </a>
            , my startup. I also maintain projects on{" "}
            <a href="https://github.com/MohtashamMurshid" target="_blank" rel="noreferrer">
              GitHub
            </a>
            , work on{" "}
            <a href="https://www.getdesign.app" target="_blank" rel="noreferrer">
              getdesign
            </a>
            , and{" "}
            <a
              href="https://www.researchgate.net/profile/Mohtasham-Madani"
              target="_blank"
              rel="noreferrer"
            >
              research
            </a>{" "}
            language models and AI systems.
          </p>
          <h2>Events</h2>
          <p>
            I am part of the{" "}
            <a href="https://www.malaysian.ai/residency" target="_blank" rel="noreferrer">
              Malaysian AI Residency
            </a>{" "}
            and I am a{" "}
            <a href="https://cursor.com/ambassadors" target="_blank" rel="noreferrer">
              Cursor Ambassador
            </a>
            . Through Cursor, I helped run Cursor x Anthropic Hackathon Malaysia in Kuala
            Lumpur. I later organized Cursor Hackathon Kashmir back home. I am now
            hosting Grok Bot Meetup Kuala Lumpur.
          </p>
          <p>
            I also host student builder sessions and help at larger community events. At
            AI Malaysia Takeover 2026, I volunteered on the Learn-a-thon floor while
            people built their first AI projects.
          </p>
          <p>
            <Link className={styles.eventsLink} href="/events">
              Events
            </Link>
          </p>
          <h2>Looking ahead</h2>
          <p>
            Right now I&apos;m obsessed with learning how language models work. I do not
            understand them as deeply as I want to yet. That gap is what I&apos;m focused on.
          </p>
        </section>

        <JourneyGraph reducedMotion={reduceMotion} />

        <section className={styles.prose} aria-label="Life away from work">
          <h2>Away from work</h2>
          <p>
            When I&apos;m away from my computer, I sleep. A lot. I play Valorant, mostly
            Viper, Omen, and Chamber. I also watch scripted Minecraft videos.
          </p>
          <p>
            I ski in Gulmarg almost every year. It is my retreat and one of the few
            things that gets my full attention away from work.
          </p>
          <p>
            Kashmir still feels like home. Every time I go back, I&apos;m still mesmerized by
            how beautiful it is. The people closest to me see me as direct and honest.
          </p>
        </section>

        <PersonalPhotoGallery />

        <section className={`${styles.prose} ${styles.closing}`} aria-label="Closing note">
          <p>
            I love computers, I care about AI, and I want to spend my time building
            things that put both to work.
          </p>
          <p className={styles.underlined}>Still building.</p>
          <p className={styles.signature}>Mohtasham</p>
          <p className={styles.signatureDate}>August 2026</p>
        </section>

        <footer className={styles.footer}>
          <p>
            <Link href="/books">Check my favorite books</Link>.{" "}
            <Link href="/house">Look around my house</Link>.
          </p>
          <p>
            You can <a href="mailto:mohtashammurshid@gmail.com">email me</a>, find me on{" "}
            <a href="https://x.com/mohtasham">X</a> and{" "}
            <a href="https://www.linkedin.com/in/mohtashammurshid/">LinkedIn</a>, browse my{" "}
            <a href="https://github.com/MohtashamMurshid">GitHub</a>, or look through{" "}
            <Link href="/work">my work</Link>.
          </p>
        </footer>
      </article>
    </main>
  );
}
