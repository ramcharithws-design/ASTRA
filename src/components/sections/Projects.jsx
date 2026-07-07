import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import Container from "../common/Container";
import projects, { projectCategories } from "../../data/projects";
import { cn } from "../../utils/cn";

// Portfolio section with a category filter bar. Filtering is done client-side
// against the `category` field on each project in src/data/projects.js.
export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative bg-base-panel py-28 md:py-36">
      <Container>
        <SectionTitle
          eyebrow="Featured Work"
          heading="Projects That Speak for Themselves"
          highlightWord="Speak"
          description="A curated selection of campaigns across the industries we serve."
        />

        {/* Category filter bar */}
        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {projectCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "rounded-full border px-5 py-2 text-xs uppercase tracking-wider transition-all duration-300",
                activeCategory === category
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-white/10 text-ink-soft hover:border-gold/40 hover:text-gold"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.a
                key={project.id}
                href={project.caseStudyUrl}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-white/5 bg-base-card"
              >
                {/* Image (or gradient placeholder if none supplied) */}
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-base-card via-[#1c1a12] to-base-card">
                    <span className="font-display text-2xl text-white/10">{project.title}</span>
                  </div>
                )}

                {/* Gradient overlay + content revealed on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-500" />

                <div className="absolute inset-x-0 bottom-0 translate-y-4 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-xs uppercase tracking-[0.2em] text-gold">{project.category}</p>
                  <h3 className="mt-2 font-display text-xl text-ink">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{project.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span key={tool} className="rounded-full bg-white/5 px-3 py-1 text-[11px] text-ink-soft">
                        {tool}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-gold">
                    View Case Study
                    <ArrowUpRight size={15} />
                  </div>
                </div>

                {/* Always-visible label (top) so the category is clear even without hover */}
                <div className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 text-[11px] uppercase tracking-wider text-ink-soft backdrop-blur-sm">
                  {project.category}
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
