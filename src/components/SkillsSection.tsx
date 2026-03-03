"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  {
    title: "Languages",
    items: [
      { name: "Python", level: 84 },
      { name: "C and C++", level: 72 },
      { name: "HTML", level: 88 },
      { name: "CSS", level: 82 },
    ],
  },
  {
    title: "Frameworks and Tools",
    items: [
      { name: "Next.js", level: 74 },
      { name: "Git", level: 83 },
      { name: "GitHub", level: 84 },
      { name: "Firebase", level: 70 },
    ],
  },
  {
    title: "Core Areas",
    items: [
      { name: "Machine Learning", level: 66 },
      { name: "Web Development", level: 80 },
      { name: "Cloud Basics", level: 61 },
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export default function SkillsSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={sectionRef} className="site-section">
      <div className="inner-wrap">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          transition={{ duration: 0.4 }}
          className="section-eyebrow"
        >
          Skills
        </motion.p>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="section-title"
        >
          Strong fundamentals for{" "}
          <span className="accent-text">building and shipping</span>.
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          transition={{ duration: 0.4, delay: 0.12 }}
          className="section-lead"
        >
          I focus on dependable tools and core concepts so I can move from idea
          to implementation quickly.
        </motion.p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {skills.map((group, index) => (
            <motion.article
              key={group.title}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              transition={{ duration: 0.4, delay: 0.18 + index * 0.06 }}
              className="card p-5"
            >
              <h3 className="font-[var(--font-mono)] text-[0.67rem] uppercase tracking-[0.14em] text-[var(--text-soft)]">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li key={item.name} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-[var(--text)]">{item.name}</span>
                      <span className="font-[var(--font-mono)] text-[0.62rem] uppercase tracking-[0.12em] text-[var(--text-soft)]">
                        {item.level}%
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[rgba(184,170,151,0.35)]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${item.level}%` } : { width: 0 }}
                        transition={{ duration: 0.5, delay: 0.22 + index * 0.08 }}
                        className="h-full rounded-full bg-[var(--accent-soft)]"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
