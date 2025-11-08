import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function DomainCards({ projectsByDomain }) {
  const [activeDomain, setActiveDomain] = useState(null);
  const toggleDomain = (d) => setActiveDomain(activeDomain === d ? null : d);

  const cardVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <section id="domains" className="section domains">
      <motion.div
        className="cards-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {Object.keys(projectsByDomain).map((domain, i) => (
          <motion.div
            key={domain}
            className={`domain-card glass ${
              activeDomain === domain ? "active" : ""
            }`}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ rotateX: -4, rotateY: 4, scale: 1.04 }}
            transition={{ type: "spring", stiffness: 170, damping: 18 }}
            onClick={() => toggleDomain(domain)}
          >
            <h3>{domain}</h3>
            <p>{projectsByDomain[domain].length} Projects</p>

            <AnimatePresence>
              {activeDomain === domain && (
                <motion.div
                  className="projects-expanded"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                >
                  {projectsByDomain[domain].map((p, idx) => (
                    <motion.div
                      key={idx}
                      className="project-item glass"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <h4>{p.title}</h4>
                      <p>{p.desc}</p>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
