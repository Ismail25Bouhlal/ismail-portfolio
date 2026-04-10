"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Mail,
  MapPin,
  Phone,
  Globe,
  GitBranch,
  GraduationCap,
} from "lucide-react";
import { projects } from "../data/projects";
import { profile, techBadges, navItems } from "../data/profile";
import { techColors } from "../data/colors";
import { skillGroups } from "../data/skills";
import { stats } from "../data/stats";
import { fadeInUp } from "../data/animations";

const featuredProjects = projects.filter((project) => project.featured);
const moreProjects = projects.filter((project) => !project.featured);

export default function Home() {
  const [showNavbar, setShowNavbar] = useState(true);
  const [showToTop, setShowToTop] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const lastScrollY = useMemo(() => ({ current: 0 }), []);

  const handleScroll = useCallback(() => {
    const currentY = window.scrollY;
    setShowToTop(currentY > 500);

    setShowNavbar((prev) => {
      const lastY = lastScrollY.current;
      lastScrollY.current = currentY;
      
      if (Math.abs(currentY - lastY) < 10) return prev;
      return currentY < lastY || currentY < 96;
    });
  }, [lastScrollY]);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    const onScroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleScroll, 80);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timeoutId);
    };
  }, [handleScroll]);

  useEffect(() => {
    const ids = navItems.map((item) => item.toLowerCase());
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0.1 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a
        href="#home"
        className="fixed top-4 left-4 -translate-y-16 focus:translate-y-0 z-50 rounded-md bg-[#0096c7] px-4 py-2 text-sm font-semibold text-white transition"
      >
        Skip to main content
      </a>
      <main className="relative overflow-x-clip subtle-grid">
        <div className="animated-bg" />

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: showNavbar ? 0 : -96, opacity: showNavbar ? 1 : 0.9 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-50 mx-auto w-full px-4 pt-3 sm:px-8"
      >
        <div className="mx-auto max-w-7xl rounded-2xl border border-[#0096c7]/30 bg-gradient-to-b from-[#0f2235]/50 to-[#0d1b2a]/80 px-4 py-3 backdrop-blur-lg sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <a href="#home" className="text-xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#00b4d8] to-[#7ddaf8]">
              IB
            </a>

            <nav className="hidden items-center gap-6 md:flex">
              {navItems.map((item) => {
                const section = item.toLowerCase();
                const active = section === activeSection;

                return (
                  <a
                    key={item}
                    href={`#${section}`}
                    className={`relative text-sm font-medium transition-all duration-300 ${
                      active ? "text-white" : "text-[#a3bcd4] hover:text-[#c7d8e8]"
                    }`}
                  >
                    {item}
                    <span
                      className={`absolute -bottom-2 left-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#0096c7] to-[#00b4d8] transition-all ${
                        active ? "w-full opacity-100" : "w-0 opacity-0"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <a
              href="#contact"
              className="inline-flex items-center rounded-full bg-gradient-to-r from-[#0096c7] to-[#00b4d8] px-4 py-2 text-sm font-semibold text-white transition hover:shadow-[0_8px_24px_rgba(0,150,199,0.35)] hover:scale-105 active:scale-95"
            >
              Hire Me
            </a>
          </div>
        </div>
        <div className="mx-auto mt-1 h-px max-w-7xl bg-gradient-to-r from-transparent via-[#00b4d8] to-transparent shadow-[0_0_20px_rgba(0,180,216,0.6),0_0_12px_rgba(0,150,199,0.4)]" />
      </motion.header>

      <motion.section
        id="home"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto max-w-7xl px-6 pb-20 pt-32 sm:px-10 md:pb-24 md:pt-36"
      >
        <div className="hero-aurora" />

        <div className="relative grid items-start gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative"
          >
          <p className="mb-5 inline-flex rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-[#9fd4e9]">
            Premium Portfolio
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-xl font-medium text-[#9fd4e9] sm:text-2xl">
            {profile.title}
          </p>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#b9ccde] sm:text-lg">
            I build complex web platforms that solve real problems
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0096c7] to-[#00b4d8] px-7 py-3 text-sm font-semibold text-white transition hover:shadow-[0_12px_32px_rgba(0,150,199,0.4)] hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#0096c7] focus:ring-offset-2 focus:ring-offset-[#0d1b2a]"
            >
              View My Work <ArrowRight size={16} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#0096c7] bg-[#0096c7]/10 px-7 py-3 text-sm font-semibold text-[#00d4ff] transition hover:bg-[#0096c7]/20 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#0096c7] focus:ring-offset-2 focus:ring-offset-[#0d1b2a]"
            >
              GitHub <GitBranch size={16} />
            </a>
          </div>

          <div className="mt-7 flex flex-wrap gap-5 text-sm text-[#b6cbde]">
            <span className="inline-flex items-center gap-2">
              <MapPin size={15} className="text-[#7ddaf8]" /> {profile.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <GraduationCap size={15} className="text-[#7ddaf8]" /> {profile.germanLevel}
            </span>
          </div>

          <div className="mt-14 flex flex-wrap gap-3 sm:gap-4">
            {techBadges.map((badge, index) => (
              <span
                key={badge}
                style={{ animationDelay: `${index * 0.55}s` }}
                className="floating-badge rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-[#d2ecf8]"
              >
                {badge}
              </span>
            ))}
          </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="glass-card relative overflow-hidden rounded-3xl p-7"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(0,180,216,0.22),transparent_45%)]" />
            <p className="text-xs uppercase tracking-[0.2em] text-[#9fd4e9]">Status</p>
            <h3 className="mt-3 text-2xl font-bold text-white">Available for High-Impact Builds</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#b9ccde]">
              Product-minded full-stack delivery from concept to deployment, with clean architecture and premium UI
              quality.
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <span className="text-[#b8cfe1]">Current Focus</span>
                <span className="font-semibold text-[#95e9ff]">Remote + Germany</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <span className="text-[#b8cfe1]">Preferred Stack</span>
                <span className="font-semibold text-[#95e9ff]">Next.js / Node.js</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <span className="text-[#b8cfe1]">Language</span>
                <span className="font-semibold text-[#95e9ff]">German B1</span>
              </div>
            </div>
          </motion.aside>
        </div>
      </motion.section>

      <motion.section
        id="projects"
        {...fadeInUp}
        className="mx-auto max-w-7xl px-6 py-16 sm:px-10 md:py-20"
      >
        <div className="flex items-center gap-4 mb-12">
          <span className="text-4xl font-bold text-[#0096c7]/30">01</span>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4 }}
            className="text-3xl font-bold text-white sm:text-4xl"
          >
            Featured Projects
          </motion.h2>
        </div>

        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.08, duration: 0.4, ease: "easeOut" }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="project-card glass-card group relative flex h-full flex-col rounded-2xl p-6 transition duration-300 hover:shadow-[0_20px_50px_rgba(0,150,199,0.25)]"
            >
              <span className="absolute right-4 top-4 rounded-full border border-[#0096c7]/45 bg-[#0096c7]/20 px-3 py-1 text-[11px] font-medium tracking-wide text-[#c8f1ff]">
                {project.badge}
              </span>

              <h3 className="mt-8 text-2xl font-semibold text-white">{project.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-[#b3c5d7]">{project.description}</p>

              {project.demo ? (
                <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-[#d7ebf8]">
                  {project.demo}
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className={`rounded-full px-3 py-1 text-xs ${techColors[item] ?? "bg-cyan-500/20 text-cyan-100"}`}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-4 pt-8">
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#85ddff] transition group-hover:text-white"
                  >
                    Live Demo -&gt; <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <span className="text-sm font-semibold text-[#83a6bf]">Private Live Demo</span>
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#85ddff] transition group-hover:text-white"
                >
                  GitHub <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 grid items-stretch gap-4 md:grid-cols-2">
          {moreProjects.map((project) => (
            <article
              key={project.title}
              className="project-card glass-card flex h-full flex-col rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.01]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm text-[#b3c5d7]">{project.description}</p>
                </div>
                <span className="rounded-full border border-[#0096c7]/45 bg-[#0096c7]/20 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-[#c8f1ff]">
                  {project.badge}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className={`rounded-full px-3 py-1 text-xs ${techColors[item] ?? "bg-cyan-500/20 text-cyan-100"}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap gap-4 pt-5">
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#85ddff]"
                  >
                    Live Demo -&gt; <ArrowUpRight size={15} />
                  </a>
                ) : null}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#85ddff]"
                >
                  GitHub <ArrowUpRight size={15} />
                </a>
              </div>
              {project.demo ? (
                <p className="mt-3 text-xs text-[#c8dcec]">{project.demo}</p>
              ) : null}
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="skills"
        {...fadeInUp}
        className="mx-auto max-w-7xl px-6 py-16 sm:px-10 md:py-20"
      >
        <div className="flex items-center gap-4 mb-12">
          <span className="text-4xl font-bold text-[#0096c7]/30">02</span>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Skills</h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: groupIndex * 0.05 }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-2xl p-5"
            >
              <h3 className="text-base font-semibold tracking-wide text-[#c6e5f3]">{group.title}</h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {group.items.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="skill-tile rounded-xl border border-white/10 bg-white/5 p-3 text-center transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.03] hover:border-[#0096c7]/60 hover:shadow-[0_8px_24px_rgba(0,150,199,0.25)]"
                    >
                      <Icon className="mx-auto h-5 w-5 text-[#7ddaf8]" />
                      <p className="mt-2 text-xs text-[#c0d4e6]">{skill.name}</p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="about"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-7xl px-6 py-16 sm:px-10 md:py-20"
      >
        <div className="flex items-center gap-4 mb-12">
          <span className="text-4xl font-bold text-[#0096c7]/30">03</span>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">About</h2>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr]">
          <div className="glass-card rounded-2xl p-7 sm:p-9">
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#bed1e2] sm:text-base">
              Self-driven Full-Stack Developer with 3+ years building production-grade platforms from scratch. Trained
              at 1337 Coding School (42 Network). I have built real systems for government research institutions, real
              estate companies, and international clients — solo, end-to-end. Based in Fès, Morocco. Open to Remote
              Work & Ausbildung in Germany.
            </p>
            <p className="mt-4 text-sm text-[#b7cbdd]">{profile.education}</p>
            <p className="mt-2 text-sm text-[#b7cbdd]">Looking for: {profile.lookingFor}</p>
          </div>

          <div className="grid gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card rounded-2xl p-6 border border-[#0096c7]/20 hover:border-[#0096c7]/40 transition-all hover:shadow-[0_12px_32px_rgba(0,150,199,0.15)]">
                <p className="text-4xl font-bold bg-gradient-to-r from-[#00b4d8] to-[#7ddaf8] bg-clip-text text-transparent">{stat.value}</p>
                <p className="mt-2 text-sm text-[#b8ccde]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        id="contact"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-7xl px-6 pb-24 pt-6 sm:px-10 md:pb-28"
      >
        <div className="glass-card rounded-2xl border-[#0096c7]/35 bg-[#0f2235] p-8 sm:p-10">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-4xl font-bold text-[#0096c7]/30">04</span>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Contact</h2>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#b7cbdd] sm:text-base">
            Interested in building something ambitious? Let&apos;s discuss your product goals and craft a high-performing
            platform.
          </p>

          <div className="mt-6 flex flex-wrap gap-6 text-sm text-[#cae3f0]">
            <span className="inline-flex items-center gap-2">
              <Mail size={15} className="text-[#7ddaf8]" /> {profile.email}
            </span>
            <span className="inline-flex items-center gap-2">
              <Phone size={15} className="text-[#7ddaf8]" /> {profile.phone}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={15} className="text-[#7ddaf8]" /> {profile.location}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#0096c7]/50 bg-gradient-to-r from-[#0096c7]/20 to-[#00b4d8]/20 px-5 py-2.5 text-sm font-medium text-[#00d4ff] transition hover:border-[#0096c7] hover:from-[#0096c7]/30 hover:to-[#00b4d8]/30 hover:shadow-[0_8px_24px_rgba(0,150,199,0.2)] focus:outline-none focus:ring-2 focus:ring-[#0096c7] focus:ring-offset-2 focus:ring-offset-[#0f2235]"
            >
              <Mail size={16} /> Email
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#0096c7]/50 bg-gradient-to-r from-[#0096c7]/20 to-[#00b4d8]/20 px-5 py-2.5 text-sm font-medium text-[#00d4ff] transition hover:border-[#0096c7] hover:from-[#0096c7]/30 hover:to-[#00b4d8]/30 hover:shadow-[0_8px_24px_rgba(0,150,199,0.2)] focus:outline-none focus:ring-2 focus:ring-[#0096c7] focus:ring-offset-2 focus:ring-offset-[#0f2235]"
            >
              <GitBranch size={16} /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#0096c7]/50 bg-gradient-to-r from-[#0096c7]/20 to-[#00b4d8]/20 px-5 py-2.5 text-sm font-medium text-[#00d4ff] transition hover:border-[#0096c7] hover:from-[#0096c7]/30 hover:to-[#00b4d8]/30 hover:shadow-[0_8px_24px_rgba(0,150,199,0.2)] focus:outline-none focus:ring-2 focus:ring-[#0096c7] focus:ring-offset-2 focus:ring-offset-[#0f2235]"
            >
              <Globe size={16} /> LinkedIn
            </a>
          </div>
        </div>

        <motion.button
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: showToTop ? 1 : 0, scale: showToTop ? 1 : 0.95 }}
          transition={{ duration: 0.2 }}
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#0096c7] bg-gradient-to-br from-[#0096c7]/30 to-[#00b4d8]/20 text-[#00d4ff] shadow-[0_0_24px_rgba(0,180,216,0.4)] backdrop-blur-md transition hover:border-[#00b4d8] hover:from-[#0096c7]/40 hover:to-[#00b4d8]/30 hover:scale-110 active:scale-95"
          aria-label="Scroll to top"
        >
          <ArrowUp size={18} />
        </motion.button>
      </motion.section>
    </main>
    </>
  );
}
