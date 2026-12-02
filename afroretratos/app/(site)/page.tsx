import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { NextEvents } from "@/components/home/NextEvents";
import { Pillars } from "@/components/home/Pillars";
import { WeaveStrip } from "@/components/ui/WeaveStrip";
import { listEvents, splitEvents } from "@/lib/content/events";

export const metadata: Metadata = {
  title: "Plataforma cultural",
  description:
    "AfroRetratos: projeto da PUCPR sobre o impacto da representatividade na autoestima de pessoas negras.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const { upcoming, past } = splitEvents(listEvents());
  const highlight = upcoming.length > 0 ? upcoming : past.slice(0, 3);

  return (
    <>
      <Hero />
      <WeaveStrip />
      <Manifesto />
      <Pillars />
      <NextEvents
        events={highlight}
        title={upcoming.length > 0 ? "Próximos eventos" : "Eventos realizados"}
      />
    </>
  );
}
