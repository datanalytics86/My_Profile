import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Copy,
  Check,
  Github,
  Linkedin,
  Mail,
  Menu,
  Printer,
  X,
} from "lucide-react";
import { useLang } from "@/lib/lang";
import { copy, navItems } from "@/lib/profile";

function SectionLabel({ number, title }: { number: string; title: string }) {
  return (
    <div className="mb-10 grid items-baseline gap-x-6 gap-y-2 md:mb-14 md:grid-cols-12">
      <span className="kicker md:col-span-2">{number}</span>
      <h2 className="font-display text-section text-fg md:col-span-10">{title}</h2>
    </div>
  );
}

function useActiveSection() {
  const [active, setActive] = useState("#inicio");

  useEffect(() => {
    const ids = ["inicio", ...navItems.map((item) => item.href.slice(1))];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const id = visible[0]?.target.id;
        if (id) setActive("#" + id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0.08, 0.25, 0.5, 0.75] },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return active;
}

export function SiteHeader({ activeHref = "" }: { activeHref?: string }) {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-bg/90 backdrop-blur-md print-hidden">
      <div className="shell flex h-14 items-center justify-between gap-4">
        <Link to="/" className="font-display text-base tracking-tight text-fg md:text-lg">
          Nicolás Andrade
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {navItems.map((item) => {
            const current = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={current ? "true" : undefined}
                className={
                  "relative py-1 text-sm transition-colors duration-150 " +
                  (current ? "text-fg" : "text-muted hover:text-fg")
                }
              >
                {t(item.label)}
                <span
                  className={
                    "absolute inset-x-0 -bottom-1 h-px bg-fg transition-opacity duration-150 " +
                    (current ? "opacity-100" : "opacity-0")
                  }
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="relative grid h-11 grid-cols-2 overflow-hidden rounded-sm border border-line bg-surface"
            role="group"
            aria-label="Idioma"
          >
            <span
              aria-hidden
              className={
                "pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-accent transition-transform duration-200 ease-[var(--ease-out-smooth)] " +
                (lang === "en" ? "translate-x-full" : "translate-x-0")
              }
            />
            {(["es", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={
                  "relative z-10 min-w-10 px-2.5 text-xs font-medium tracking-wide uppercase transition-colors duration-150 " +
                  (lang === code ? "text-accent-fg" : "text-muted hover:text-fg")
                }
              >
                {code}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-sm border border-line bg-surface text-fg lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" className="border-t border-line bg-bg lg:hidden">
          <ul className="shell flex flex-col py-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block px-1 py-3 text-base text-fg"
                >
                  {t(item.label)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

function Hero() {
  const { t } = useLang();

  return (
    <section id="inicio" className="border-b border-line">
      <div className="shell grid md:grid-cols-12 md:items-stretch">
        <div className="flex h-full flex-col gap-6 py-10 md:col-span-6 md:justify-between md:gap-10 md:py-16 md:pr-12 lg:py-20">
          <p className="kicker reveal">{t(copy.hero.kicker)}</p>
          <div>
            <p className="reveal reveal-2 text-sm text-muted">{t(copy.hero.greeting)}</p>
            <h1 className="reveal reveal-2 mt-1 font-display text-display text-fg">{copy.hero.name}</h1>
            <p className="reveal reveal-3 mt-5 max-w-md font-display text-lead text-fg">
              {t(copy.hero.title)}
            </p>
            <p className="reveal reveal-3 mt-4 max-w-md text-sm leading-relaxed text-muted md:text-base">
              {t(copy.hero.description)}
            </p>

            <div className="reveal reveal-4 mt-8 flex flex-wrap gap-2.5">
              <a href="#contacto" className="tap tap-hero pl-4 pr-3.5">
                {t(copy.hero.ctaPrimary)}
              </a>
              <a href="#experiencia" className="tap tap-hero-ghost">
                {t(copy.hero.ctaSecondary)}
              </a>
              <Link to="/cv" className="tap tap-hero-ghost pl-4 pr-3">
                {t(copy.hero.ctaCv)}
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            <p className="reveal reveal-5 mt-8 flex items-center gap-2.5 text-sm text-muted">
              <span className="size-1.5 shrink-0 bg-fg" aria-hidden />
              {t(copy.hero.available)}
            </p>
          </div>
        </div>

        <div className="md:col-span-6 md:flex md:py-16 lg:py-20">
          <div className="hero-photo relative w-full overflow-hidden bg-hero">
            <img
              src="/hero.jpg"
              alt={t(copy.hero.photoAlt)}
              className="absolute inset-0 size-full outline outline-1 -outline-offset-1 outline-fg/10"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const { t } = useLang();

  return (
    <section id="sobre-mi" className="scroll-mt-14 border-b border-line">
      <div className="shell section">
        <SectionLabel number={copy.about.number} title={t(copy.about.title)} />
        <div className="grid gap-6 md:grid-cols-12">
          <div className="space-y-5 text-base leading-relaxed text-muted md:col-span-10 md:col-start-3 md:max-w-3xl">
            <p>{t(copy.about.p1)}</p>
            <p>{t(copy.about.p2)}</p>
            <p>{t(copy.about.p3)}</p>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 border-y border-line md:mt-16 md:grid-cols-4">
          {copy.stats.map((stat, i) => (
            <div
              key={stat.value}
              className={
                "border-line py-5 md:py-6 " +
                (i === 0 ? "border-r border-b pr-5 md:border-b-0" : "") +
                (i === 1 ? "border-b pl-5 md:border-b-0 md:border-r md:px-5" : "") +
                (i === 2 ? "border-r pr-5 pt-5 md:border-r md:px-5 md:pt-6" : "") +
                (i === 3 ? "pl-5 pt-5 md:pt-6" : "")
              }
            >
              <dt className="sr-only">{t(stat.label)}</dt>
              <dd className="flex items-baseline gap-1.5 font-display text-3xl tracking-tight text-fg md:text-4xl">
                {"prefix" in stat ? (
                  <span className="font-sans text-xs font-medium tracking-wide text-subtle uppercase">
                    {stat.prefix}
                  </span>
                ) : null}
                <span className="tabular-nums">{stat.value}</span>
              </dd>
              <p className="mt-2 text-xs leading-snug text-muted">{t(stat.label)}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Experience() {
  const { t } = useLang();

  return (
    <section id="experiencia" className="scroll-mt-14 border-b border-line">
      <div className="shell section">
        <SectionLabel number={copy.experience.number} title={t(copy.experience.title)} />
        <ol>
          {copy.experience.items.map((job, i) => (
            <li
              key={job.company}
              className="grid gap-5 border-t border-line py-9 md:grid-cols-12 md:gap-8 md:py-11"
            >
              <div className="md:col-span-4">
                <p className="kicker">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-2xl leading-snug text-fg">{t(job.role)}</h3>
                <p className="mt-3 text-sm font-medium text-fg">{job.company}</p>
                <p className="mt-1 text-sm text-muted">{t(job.dates)}</p>
              </div>
              <div className="md:col-span-8 md:border-l md:border-line md:pl-8">
                <p className="text-sm leading-relaxed text-fg md:text-base">{t(job.project)}</p>
                <ul className="mt-5 space-y-2.5">
                  {job.points.map((point) => (
                    <li key={t(point)} className="rule-row text-sm leading-relaxed text-muted">
                      <span className="mt-2 size-1 shrink-0 bg-subtle" aria-hidden />
                      <span>{t(point)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm border border-line bg-surface px-2.5 py-1 text-xs text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Skills() {
  const { t } = useLang();

  return (
    <section id="habilidades" className="scroll-mt-14 border-b border-line bg-surface">
      <div className="shell section">
        <SectionLabel number={copy.skills.number} title={t(copy.skills.title)} />
        <ul className="grid md:grid-cols-2">
          {copy.skills.items.map((skill, i) => (
            <li
              key={skill.name}
              className={
                "border-t border-line py-5 " +
                (i % 2 === 0 ? "md:pr-8" : "md:border-l md:pl-8") +
                (i < 2 ? " md:border-t" : "")
              }
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-sm font-medium text-fg">{skill.name}</h3>
                <span className="font-mono text-xs tabular-nums text-subtle">{skill.level}/7</span>
              </div>
              <p className="mt-1 text-sm text-muted">
                {t(skill.pillar)}
                <span className="text-subtle"> · </span>
                {t(skill.headline)}
              </p>
              <div className="mt-3 flex gap-1" aria-hidden>
                {Array.from({ length: 7 }).map((_, n) => (
                  <span
                    key={n}
                    className={"h-0.5 flex-1 " + (n < skill.level ? "bg-accent" : "bg-line")}
                  />
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Projects() {
  const { t } = useLang();

  return (
    <section id="proyectos" className="scroll-mt-14 border-b border-line">
      <div className="shell section">
        <SectionLabel number={copy.projects.number} title={t(copy.projects.title)} />
        <div className="grid gap-0 md:grid-cols-3">
          {copy.projects.items.map((project, i) => (
            <article
              key={project.year}
              className={
                "flex flex-col border-t border-line py-7 " +
                (i > 0 ? "md:border-l md:pl-8" : "") +
                (i < 2 ? " md:pr-8" : "")
              }
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="kicker">{project.year}</span>
                <span className="font-mono text-xs tabular-nums text-fg">{project.impact}</span>
              </div>
              <h3 className="mt-5 font-display text-xl leading-snug text-fg">{t(project.title)}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{t(project.description)}</p>
              <p className="mt-6 text-xs tracking-wide text-subtle">{project.skills.join(" · ")}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  const { t } = useLang();

  return (
    <section id="educacion" className="scroll-mt-14 border-b border-line">
      <div className="shell section">
        <SectionLabel number={copy.education.number} title={t(copy.education.title)} />
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="kicker mb-5">{t(copy.education.degreesTitle)}</h3>
            <ul>
              {copy.education.degrees.map((d) => (
                <li key={d.year + t(d.name)} className="grid grid-cols-[1fr_auto] gap-4 border-t border-line py-4">
                  <div>
                    <p className="text-sm text-fg md:text-base">{t(d.name)}</p>
                    <p className="mt-1 text-sm text-muted">{d.school}</p>
                  </div>
                  <p className="pt-0.5 font-mono text-xs tabular-nums text-subtle">{d.year}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="kicker mb-5">{t(copy.education.certsTitle)}</h3>
            <ul>
              {copy.education.certs.map((c) => {
                const year = typeof c.year === "string" ? c.year : t(c.year);
                return (
                  <li key={c.school + year} className="grid grid-cols-[1fr_auto] gap-4 border-t border-line py-4">
                    <div>
                      <p className="text-sm text-fg">{t(c.name)}</p>
                      <p className="mt-1 text-sm text-muted">{c.school}</p>
                    </div>
                    <p className="pt-0.5 text-right font-mono text-xs tabular-nums text-subtle">{year}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { t, lang } = useLang();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = [
      lang === "es" ? `Nombre: ${name}` : `Name: ${name}`,
      `Email: ${email}`,
      "",
      message,
    ].join("\n");
    const href = `mailto:${copy.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(copy.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.prompt(t(copy.contact.copyEmail), copy.contact.email);
    }
  };

  const details: { label: string; value: ReactNode }[] = [
    {
      label: t(copy.contact.emailLabel),
      value: (
        <a href={`mailto:${copy.contact.email}`} className="hover:underline">
          {copy.contact.email}
        </a>
      ),
    },
    {
      label: t(copy.contact.phoneLabel),
      value: (
        <a href={copy.contact.phoneHref} className="hover:underline">
          {copy.contact.phone}
        </a>
      ),
    },
    {
      label: t(copy.contact.locationLabel),
      value: t(copy.contact.location),
    },
    {
      label: copy.contact.linkedinLabel,
      value: (
        <a href={copy.contact.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
          nicolas-andrade
        </a>
      ),
    },
  ];

  return (
    <section id="contacto" className="scroll-mt-14">
      <div className="shell section">
        <SectionLabel number={copy.contact.number} title={t(copy.contact.title)} />
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <h3 className="font-display text-3xl leading-tight text-fg">{t(copy.contact.heading)}</h3>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{t(copy.contact.blurb)}</p>

            <dl className="mt-8">
              {details.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[6.5rem_1fr] items-baseline gap-3 border-t border-line py-3 text-sm"
                >
                  <dt className="text-subtle">{row.label}</dt>
                  <dd className="text-fg">{row.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap gap-2">
              <button type="button" onClick={copyEmail} className="tap tap-ghost pl-3.5 pr-4">
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                {copied ? t(copy.contact.copied) : t(copy.contact.copyEmail)}
              </button>
              <Link to="/cv" className="tap tap-primary pl-3.5 pr-4">
                <Printer className="size-3.5" />
                {t(copy.hero.ctaCv)}
              </Link>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="rounded-xl bg-surface p-5 shadow-border md:col-span-7 md:p-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs tracking-wide text-muted uppercase">
                {t(copy.contact.formName)}
                <input className="field" required value={name} onChange={(e) => setName(e.target.value)} />
              </label>
              <label className="block text-xs tracking-wide text-muted uppercase">
                {t(copy.contact.formEmail)}
                <input
                  type="email"
                  className="field"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
            </div>
            <label className="mt-4 block text-xs tracking-wide text-muted uppercase">
              {t(copy.contact.formSubject)}
              <input className="field" required value={subject} onChange={(e) => setSubject(e.target.value)} />
            </label>
            <label className="mt-4 block text-xs tracking-wide text-muted uppercase">
              {t(copy.contact.formMessage)}
              <textarea
                className="field"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>
            <button type="submit" className="tap tap-primary mt-5 w-full sm:w-auto">
              {t(copy.contact.formSend)}
            </button>
            <p className="mt-3 text-xs leading-relaxed text-subtle">{t(copy.contact.formHint)}</p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-line print-hidden">
      <div className="shell flex flex-col gap-4 py-7 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          {copy.hero.name}
          <span className="text-subtle"> · </span>
          {t(copy.footer.note)}
        </p>
        <div className="flex items-center gap-5">
          <a
            href={copy.contact.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hover:text-fg"
          >
            <Linkedin className="size-4" />
          </a>
          <a
            href="https://github.com/datanalytics86"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hover:text-fg"
          >
            <Github className="size-4" />
          </a>
          <a href={`mailto:${copy.contact.email}`} aria-label="Email" className="hover:text-fg">
            <Mail className="size-4" />
          </a>
          <span className="font-mono text-xs tabular-nums">© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}

export function LandingPage() {
  const activeHref = useActiveSection();

  return (
    <div className="min-h-svh bg-bg text-fg">
      <a
        href="#sobre-mi"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-surface focus:px-3 focus:py-2"
      >
        Skip
      </a>
      <SiteHeader activeHref={activeHref} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export function CvPage() {
  const { t } = useLang();

  return (
    <div className="min-h-svh bg-bg text-fg">
      <SiteHeader />
      <main className="cv-sheet mx-auto max-w-3xl px-5 py-12 md:px-8 md:py-16">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 print-hidden">
          <Link to="/" className="text-sm text-muted hover:text-fg">
            ← {t(copy.cv.back)}
          </Link>
          <button type="button" onClick={() => window.print()} className="tap tap-primary pl-3.5 pr-4">
            <Printer className="size-3.5" />
            {t(copy.cv.print)}
          </button>
        </div>

        <header className="grid gap-6 border-b border-line pb-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="kicker">{t(copy.cv.title)}</p>
            <h1 className="mt-2 font-display text-4xl tracking-tight">{copy.hero.name}</h1>
            <p className="mt-2 text-muted">{t(copy.hero.title)}</p>
          </div>
          <div className="space-y-1 text-sm text-muted md:col-span-5 md:text-right">
            <p>{copy.contact.email}</p>
            <p>{copy.contact.phone}</p>
            <p>{t(copy.contact.location)}</p>
            <p>{t(copy.cv.languages)}</p>
          </div>
        </header>

        <section className="mt-8 border-b border-line pb-8">
          <h2 className="kicker">{t(copy.about.title)}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{t(copy.about.p1)}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{t(copy.about.p2)}</p>
        </section>

        <section className="mt-8 border-b border-line pb-8">
          <h2 className="kicker">{t(copy.experience.title)}</h2>
          <div className="mt-4 space-y-6">
            {copy.experience.items.map((job) => (
              <article key={job.company} className="grid gap-1 md:grid-cols-[8.5rem_1fr] md:gap-6">
                <p className="font-mono text-xs text-subtle">{t(job.dates)}</p>
                <div>
                  <h3 className="text-sm font-medium text-fg">
                    {t(job.role)}
                    <span className="font-normal text-muted"> · {job.company}</span>
                  </h3>
                  <p className="mt-1 text-sm text-muted">{t(job.project)}</p>
                  <ul className="mt-2 space-y-1">
                    {job.points.map((p) => (
                      <li key={t(p)} className="rule-row text-sm text-muted">
                        <span className="mt-2 size-1 shrink-0 bg-subtle" aria-hidden />
                        <span>{t(p)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-8 border-b border-line pb-8 md:grid-cols-2">
          <div>
            <h2 className="kicker">{t(copy.education.degreesTitle)}</h2>
            <ul className="mt-4 space-y-3">
              {copy.education.degrees.map((d) => (
                <li key={d.year + t(d.name)} className="text-sm">
                  <p className="text-fg">{t(d.name)}</p>
                  <p className="text-muted">
                    {d.school}, {d.year}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="kicker">{t(copy.education.certsTitle)}</h2>
            <ul className="mt-4 space-y-3">
              {copy.education.certs.map((c) => {
                const year = typeof c.year === "string" ? c.year : t(c.year);
                return (
                  <li key={c.school + year} className="text-sm">
                    <p className="text-fg">{t(c.name)}</p>
                    <p className="text-muted">
                      {c.school}, {year}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="kicker">{t(copy.skills.title)}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {copy.skills.items.map((s) => s.name).join("  ·  ")}
          </p>
        </section>
      </main>
    </div>
  );
}
