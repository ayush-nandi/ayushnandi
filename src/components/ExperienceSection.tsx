"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const items = [
  {
    year: "2026",
    title: "3rd Runner-Up, IMPETUS Hackathon",
    org: "IEM Kolkata",
    summary:
      "Built LifeLink, a donor and patient matching platform. Led frontend implementation and interface workflow.",
    links: [
      { label: "GitHub", href: "https://github.com/ayush-nandi/lifelink" },
      { label: "Live Demo", href: "https://lifelink-a61c1.web.app/" },
    ],
  },
  {
    year: "2025 - Present",
    title: "GDG IEM Member",
    org: "Google Developer Groups at IEM",
    summary:
      "Participating in workshops, technical sessions, and collaborative events around modern development practices.",
    links: [],
  },
  {
    year: "Oct - Nov 2025",
    title: "Cloud Study Jam Participant",
    org: "Google Developer Groups",
    summary:
      "Completed practical cloud and AI learning labs with hands-on exposure to deployment and tooling.",
    links: [],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export default function ExperienceSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={sectionRef} className="site-section alt">
      <div className="inner-wrap">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          transition={{ duration: 0.4 }}
          className="section-eyebrow"
        >
          Experience
        </motion.p>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="section-title"
        >
          Project and community milestones.
        </motion.h2>

        <div className="relative mt-8 space-y-4">
          <div className="timeline-line absolute bottom-0 left-[11px] top-0 hidden w-px md:block" />

          {items.map((item, index) => (
            <motion.article
              key={item.title}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              transition={{ duration: 0.4, delay: 0.12 + index * 0.08 }}
              className="relative flex gap-4"
            >
              <div className="hidden w-6 shrink-0 md:block">
                <span className="absolute left-[6px] mt-6 h-2.5 w-2.5 rounded-full border border-[var(--line-strong)] bg-[var(--surface)]" />
              </div>

              <div className="card w-full p-5">
                <p className="font-[var(--font-mono)] text-[0.65rem] uppercase tracking-[0.14em] text-[var(--text-soft)]">
                  {item.year}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-[var(--text)]">{item.title}</h3>
                <p className="mt-1 text-sm text-[var(--accent)]">{item.org}</p>
                <p className="mt-3 text-[0.95rem] leading-7 text-[var(--text-muted)]">
                  {item.summary}
                </p>

                {item.links.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline text-[0.68rem]"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
