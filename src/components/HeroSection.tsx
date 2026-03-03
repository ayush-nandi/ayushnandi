"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function HeroSection() {
  return (
    <section className="site-section flex min-h-screen items-center pt-28 md:pt-32">
      <div className="inner-wrap">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.45 }}
          className="section-eyebrow"
        >
          Kolkata, India | AI/ML and Web
        </motion.p>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.52, delay: 0.08 }}
          className="m-0 max-w-[16ch] text-[clamp(2.4rem,7.5vw,5.3rem)] leading-[0.98] tracking-[-0.035em]"
        >
          I build clear, reliable digital products.
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.52, delay: 0.16 }}
          className="mt-6 max-w-[64ch] text-[1.05rem] leading-8 text-[var(--text-muted)]"
        >
          I am Ayush Nandi, a Computer Science student focused on AI/ML and
          practical product engineering. I care about clean implementation,
          measurable outcomes, and good user experience.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.52, delay: 0.24 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <a href="#experience" className="btn btn-primary">
            View Experience
          </a>
          <a href="#contact" className="btn btn-outline">
            Contact Me
          </a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.52, delay: 0.3 }}
          className="mt-9 grid gap-3 sm:grid-cols-3"
        >
          {[
            { key: "Focus", value: "AI/ML and Product Engineering" },
            { key: "Location", value: "Kolkata, India" },
            { key: "Open To", value: "Internships and Collaboration" },
          ].map((item) => (
            <div key={item.key} className="card p-4">
              <p className="font-[var(--font-mono)] text-[0.62rem] uppercase tracking-[0.14em] text-[var(--text-soft)]">
                {item.key}
              </p>
              <p className="mt-1 text-sm text-[var(--text)]">{item.value}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
