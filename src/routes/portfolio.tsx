import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { divisionsQuery, projectsQuery, settingsQuery, metricsOf } from "@/lib/queries";
import { DivisionsGrid, PageHero, ProjectsShowcase } from "@/components/site/Sections";
import { Reveal, SectionHead } from "@/components/site/Reveal";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio & Industries — The Ghost Group Of Companies" },
      {
        name: "description",
        content: "Explore the Group's seven industry divisions and flagship ventures.",
      },
      { property: "og:title", content: "Portfolio & Industries — The Ghost Group" },
      {
        property: "og:description",
        content: "Divisions, flagship projects and quarterly insights.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context: { queryClient: q } }) =>
    Promise.all([
      q.ensureQueryData(divisionsQuery),
      q.ensureQueryData(projectsQuery),
      q.ensureQueryData(settingsQuery),
    ]),
  component: Portfolio,
});

function Portfolio() {
  const { data: divisions } = useSuspenseQuery(divisionsQuery);
  const { data: projects } = useSuspenseQuery(projectsQuery);
  const { data: s } = useSuspenseQuery(settingsQuery);
  return (
    <>
      <PageHero
        eyebrow="Portfolio & Industries"
        title="An ecosystem of enduring enterprises."
        intro="From payment rails to power grids, our divisions form an integrated platform for global growth."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=2000&q=80"
      />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHead eyebrow="Divisions" title="Industry verticals" />
        <DivisionsGrid divisions={divisions} />
      </section>
      <section className="arch-grid bg-timber py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead light eyebrow="Flagship Projects" title="Hi-Fi Ventures" />
          <ProjectsShowcase projects={projects} />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHead eyebrow="Gallery" title="Inside the Group" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[...divisions, ...projects].slice(0, 8).map((x, i) => (
            <Reveal
              key={x.id}
              delay={i * 0.04}
              className={i % 5 === 0 ? "md:col-span-2 md:row-span-2" : ""}
            >
              <img
                src={x.cover_url ?? ""}
                alt={x.name}
                loading="lazy"
                className="h-full w-full rounded-lg object-cover"
              />
            </Reveal>
          ))}
        </div>
      </section>
      <section className="border-t bg-secondary/50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead eyebrow="Quarterly Insights" title="Group performance at a glance" />
          <div className="grid gap-6 md:grid-cols-4">
            {metricsOf(s.stats).map((m) => (
              <div key={m.label} className="rounded-lg border bg-card p-8">
                <p className="font-display text-4xl font-bold">{m.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
