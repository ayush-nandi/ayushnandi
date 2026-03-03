"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
};

export default function AboutSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={sectionRef} className="site-section alt">
      <div className="inner-wrap">
        <div className="grid items-center gap-10 lg:grid-cols-[340px_minmax(0,1fr)]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            transition={{ duration: 0.45 }}
            className="card overflow-hidden"
          >
            <div className="relative aspect-[4/5]">
              <Image
                src="/ayushportfolio.jpg"
                alt="Ayush Nandi portrait"
                fill
                sizes="(max-width: 1024px) 90vw, 340px"
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

          <div>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="section-eyebrow"
            >
              About
            </motion.p>

            <motion.h2
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="section-title"
            >
              A practical builder with interest in{" "}
              <span className="accent-text">intelligent systems</span>.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="section-lead"
            >
              I study Computer Science at IEM Kolkata and work on projects that
              combine data, ML ideas, and product thinking. My goal is to build
              software that is straightforward to use and meaningful in real
              workflows.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mt-6 flex flex-wrap gap-2.5"
            >
              {[
                "AI/ML Learner",
                "Hackathon Builder",
                "GDG IEM Member",
                "Web Product Focus",
              ].map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
