import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { settingsQuery } from "@/lib/queries";
import { ContactSection, PageHero } from "@/components/site/Sections";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact The Ghost Group Of Companies" },
      {
        name: "description",
        content:
          "Contact the Executive Desk for business, partnership, supplier, media and general enquiries.",
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(settingsQuery),
  component: Contact,
});

function Contact() {
  const { data } = useSuspenseQuery(settingsQuery);
  return (
    <>
      <PageHero
        eyebrow="Contact the Group"
        title="Start a conversation with the Executive Desk."
        intro="Tell us what you are building, where you are going and how we can help. Every enquiry is routed to the appropriate team."
        image="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=2000&q=80"
      />
      <ContactSection settings={data} />
    </>
  );
}
