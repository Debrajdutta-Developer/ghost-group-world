import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, DoorOpen, Lightbulb, Radio, Users } from "lucide-react";

const spaces = [
  {
    no: "01",
    title: "The Main Boardroom",
    type: "Decision environment",
    image: "/ghost-boardroom.jpg",
    body: "A room designed for clarity: one table, one shared view and the discipline to make decisions that hold up beyond the quarter.",
  },
  {
    no: "02",
    title: "Operations Control Centre",
    type: "Always-on intelligence",
    image: "/ghost-control-room.jpg",
    body: "A live view across the Group's markets, platforms and critical systems—calmly monitored by the people closest to the signal.",
  },
  {
    no: "03",
    title: "Research & Innovation Centre",
    type: "Future systems",
    image: "/ghost-innovation-lab.jpg",
    body: "The lab where prototypes become capabilities: applied AI, infrastructure experiments and new ways to make complex systems useful.",
  },
  {
    no: "04",
    title: "Chairman’s Office & Guest Lounge",
    type: "Private hospitality",
    image: "/ghost-executive-lounge.jpg",
    body: "A quieter layer of the headquarters for conversations that need time, context and a little distance from the noise.",
  },
];

export const Route = createFileRoute("/facilities")({
  head: () => ({
    meta: [
      { title: "Corporate Headquarters — The Ghost Group" },
      {
        name: "description",
        content:
          "Step inside the illustrative corporate headquarters of The Ghost Group Of Companies.",
      },
    ],
  }),
  component: Facilities,
});

function Facilities() {
  return (
    <div className="bg-[#0b0c0d] text-[#e9e7e2]">
      <header className="border-b border-white/10 px-6 pb-20 pt-40 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <p className="mb-6 text-[11px] uppercase tracking-[.35em] text-[#b7a27d]">
            Corporate headquarters · illustrative environments
          </p>
          <h1 className="max-w-5xl font-display text-6xl leading-[.92] tracking-[-.06em] sm:text-8xl">
            The rooms behind
            <br />
            <em className="font-serif font-light text-[#b7a27d]">the work.</em>
          </h1>
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-white/55">
            A digital tour of the spaces where strategy, operations, research and relationships come
            together. These are illustrative representations, not verified photographs of actual
            facilities.
          </p>
        </div>
      </header>
      <section className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12">
        <div className="grid gap-20">
          {spaces.map((space, i) => (
            <article
              key={space.no}
              className="grid items-center gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-20"
            >
              <div className={i % 2 ? "lg:order-2" : ""}>
                <p className="text-[10px] tracking-[.3em] text-[#b7a27d]">
                  {space.no} · {space.type}
                </p>
                <h2 className="mt-5 max-w-md font-display text-4xl leading-[1] tracking-[-.04em] sm:text-6xl">
                  {space.title}
                </h2>
                <p className="mt-7 max-w-md text-base leading-relaxed text-white/50">
                  {space.body}
                </p>
                <div className="mt-9 flex items-center gap-3 text-xs uppercase tracking-[.22em] text-[#e2c99c]">
                  Explore the environment <ArrowRight className="h-4 w-4" />
                </div>
              </div>
              <div className={i % 2 ? "lg:order-1" : ""}>
                <img
                  src={space.image}
                  alt={space.title}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="border-y border-white/10 bg-[#111315] py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <p className="mb-12 text-[11px] uppercase tracking-[.3em] text-[#b7a27d]">
            The headquarters programme
          </p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [DoorOpen, "Executive offices", "A quiet, connected layer for leadership."],
              [
                Radio,
                "International conference centre",
                "A bridge between teams, markets and time zones.",
              ],
              [Lightbulb, "Technology laboratory", "A space to test what comes next."],
              [Users, "People & culture", "Places designed for belonging and exchange."],
            ].map(([Icon, title, text]) => {
              const I = Icon as typeof DoorOpen;
              return (
                <div key={title as string} className="border border-white/10 p-6">
                  <I className="h-5 w-5 text-[#b7a27d]" />
                  <h3 className="mt-12 text-lg">{title as string}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/40">{text as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-6 py-24 text-center lg:px-12">
        <p className="text-[11px] uppercase tracking-[.3em] text-[#b7a27d]">Continue the tour</p>
        <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl tracking-[-.04em] sm:text-6xl">
          From the rooms to the people.
        </h2>
        <Link
          to="/leadership"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#e9e7e2] px-6 py-3 text-sm font-medium text-[#111315]"
        >
          Meet leadership <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
