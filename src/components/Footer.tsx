"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const socials = [
  { label: "LinkedIn", href: "https://linkedin.com/in/ayushnandi" },
  { label: "GitHub", href: "https://github.com/ayush-nandi" },
  { label: "Email", href: "mailto:ayushnandi353@gmail.com" },
];

export default function Footer() {
  const footerRef = useRef(null);
  const inView = useInView(footerRef, { once: true, margin: "-80px" });

  return (
    <footer id="contact" ref={footerRef} className="site-section border-t border-[var(--line)]">
      <div className="inner-wrap">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="section-eyebrow justify-center">Contact</p>
          <h2 className="mx-auto max-w-[14ch] text-[clamp(1.9rem,4.7vw,3rem)] leading-[1.08] tracking-[-0.02em]">
            Interested in building together?
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-[1rem] leading-8 text-[var(--text-muted)]">
            I am open to internships, project collaborations, and meaningful
            technical conversations.
          </p>
          <a href="mailto:ayushnandi353@gmail.com" className="btn btn-primary mt-7">
            Send Message
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
        >
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="btn btn-outline text-[0.68rem]"
            >
              {social.label}
            </a>
          ))}
        </motion.div>

        <div className="mt-10 border-t border-[var(--line)] pt-4 text-center">
          <p className="font-[var(--font-mono)] text-[0.64rem] uppercase tracking-[0.14em] text-[var(--text-soft)]">
            {new Date().getFullYear()} Ayush Nandi | Next.js Portfolio
          </p>
        </div>
      </div>
    </footer>
  );
}
