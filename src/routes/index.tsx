import { createFileRoute } from "@tanstack/react-router";

import { ProposalExperience } from "@/components/proposal-experience";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "for-myqueen — a letter under the stars" },
      {
        name: "description",
        content: "A quiet midnight garden, a heartfelt letter, and a little gift made just for you.",
      },
      { property: "og:title", content: "for-myqueen — a letter under the stars" },
      {
        property: "og:description",
        content: "A quiet midnight garden, a heartfelt letter, and a little gift made just for you.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProposalExperience,
});