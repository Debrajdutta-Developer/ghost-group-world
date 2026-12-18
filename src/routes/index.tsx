import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  articlesQuery,
  divisionsQuery,
  leadersQuery,
  metricsOf,
  projectsQuery,
  settingsQuery,
} from "@/lib/queries";
import {
  ArticleCard,
  ContactSection,
  DivisionsGrid,
  LeaderGrid,
  ProjectsShowcase,
} from "@/components/site/Sections";
import { Reveal, SectionHead } from "@/components/site/Reveal";

const HERO = "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=2400&q=80";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Ghost Group Of Companies — Architecting the Future" },
      {
        name: "description",
        content:
          "A global conglomerate across e-commerce, fintech, AI & cloud, real estate, logistics, healthcare and clean energy.",
      },
      { property: "og:title", content: "The Ghost Group Of Companies" },
      { property: "og:description", content: "Architecting the future across global industries." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", as: "image", href: HERO }],
  }),
  loader: ({ context: { queryClient: q } }) =>
    Promise.all([
      q.ensureQueryData(settingsQuery),
      q.ensureQueryData(divisionsQuery),
      q.ensureQueryData(projectsQuery),
      q.ensureQueryData(leadersQuery),
      q.ensureQueryData(articlesQuery),
    ]),
  component: Home,
});

function Home() {
  const { data: s } = useSuspenseQuery(settingsQuery);
  const { data: divisions } = useSuspenseQuery(divisionsQuery);
  const { data: projects } = useSuspenseQuery(projectsQuery);
  const { data: leaders } = useSuspenseQuery(leadersQuery);
  const { data: articles } = useSuspenseQuery(articlesQuery);
  return (
    <>
      <section className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-timber-deep">
        <motion.img
          src={HERO}
          alt=""
          fetchPriority="high"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: "easeOut" }}
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-linear-to-t from-timber-deep via-timber-deep/60 to-timber-deep/20" />
        <div className="arch-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-40">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="eyebrow mb-6"
          >
            Est. Global Conglomerate · Seven Industries
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl text-5xl font-extrabold leading-[1.02] text-parchment md:text-7xl lg:text-8xl"
          >
            {s.hero_headline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-8 max-w-2xl text-lg text-parchment/70"
          >
            {s.hero_subheadline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 rounded-full bg-brass-gradient px-7 py-3.5 font-semibold text-timber-deep"
            >
              Explore Divisions <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/careers"
              className="rounded-full border border-parchment/30 px-7 py-3.5 font-semibold text-parchment backdrop-blur hover:border-brass"
            >
              Careers
            </Link>
          </motion.div>
          <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-parchment/10 bg-parchment/10 md:grid-cols-4">
            {metricsOf(s.stats).map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.1 }}
                className="bg-timber-deep/80 p-6 backdrop-blur"
              >
                <p className="font-display text-3xl font-bold text-brass-gradient md:text-4xl">
                  {m.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-parchment/60">{m.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <SectionHead
          eyebrow="Global Industry Ecosystems"
          title="Seven verticals. One integrated enterprise."
          intro="Each division operates independently and compounds the strength of the whole — shared capital, shared intelligence, shared infrastructure."
        />
        <DivisionsGrid divisions={divisions} />
      </section>

      <section className="arch-grid bg-timber py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead
            light
            eyebrow="Hi-Fi Ventures"
            title="Flagship initiatives reshaping global markets."
          />
          <ProjectsShowcase projects={projects.filter((p) => p.featured)} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead eyebrow="Leadership & Board" title="Stewards of the enterprise." />
          <Link
            to="/leadership"
            className="mb-12 inline-flex items-center gap-1 font-semibold hover:text-brass"
          >
            Full directory <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <LeaderGrid leaders={leaders} limit={3} />
      </section>

      <section className="border-t bg-secondary/50 py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead eyebrow="Newsroom" title="Insights from across the Group." />
            <Link
              to="/articles"
              className="mb-12 inline-flex items-center gap-1 font-semibold hover:text-brass"
            >
              All stories <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-10 md:grid-cols-3">
            {articles.slice(0, 3).map((a, i) => (
              <Reveal key={a.id} delay={i * 0.08}>
                <ArticleCard a={a} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactSection settings={s} />
    </>
  );
}
