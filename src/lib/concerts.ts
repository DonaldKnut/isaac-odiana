export type Concert = {
  id: string;
  name: string;
  nameFr: string;
  project: string;
  startDate: string;
  time?: string;
  venue: string;
  city: string;
  country: string;
  description: string;
  descriptionFr: string;
  ticketUrl?: string;
  status: "upcoming" | "past";
};

/** Curated live dates for Event schema + concerts SEO landing. */
export const concerts: Concert[] = [
  {
    id: "sunside-shorter-2026-12-22",
    name: "Hommage à Wayne Shorter with Senia Quintet",
    nameFr: "Hommage à Wayne Shorter avec Senia Quintet",
    project: "Senia Jazz Quintet",
    startDate: "2026-12-22",
    time: "19:00",
    venue: "Sunside",
    city: "Paris",
    country: "FR",
    description:
      "Isaac Odiana on drums with Senia Quintet for a Wayne Shorter tribute at Sunside, Paris.",
    descriptionFr:
      "Isaac Odiana à la batterie avec le Senia Quintet pour un hommage à Wayne Shorter au Sunside, Paris.",
    ticketUrl: "https://www.jazzucrist.com/artist/isaac-odiana",
    status: "upcoming",
  },
  {
    id: "alex-terrier-2026-12-16",
    name: "Alex Terrier Quintet",
    nameFr: "Alex Terrier Quintet",
    project: "Alex Terrier Quintet",
    startDate: "2026-12-16",
    time: "19:30",
    venue: "Jass Club Paris",
    city: "Paris",
    country: "FR",
    description:
      "Live jazz in Paris featuring Isaac Odiana on drums with the Alex Terrier Quintet.",
    descriptionFr:
      "Concert jazz à Paris avec Isaac Odiana à la batterie au sein de l’Alex Terrier Quintet.",
    ticketUrl: "https://lylo.fr/artiste/isaac-odiana-batterie",
    status: "upcoming",
  },
  {
    id: "blackmany-seine-2026-11",
    name: "Blackmany Trio residency showcase — La Seine Musicale",
    nameFr: "Showcase résidence Blackmany Trio — La Seine Musicale",
    project: "Blackmany Trio",
    startDate: "2026-11-25",
    venue: "La Seine Musicale",
    city: "Boulogne-Billancourt",
    country: "FR",
    description:
      "Blackmany Trio (Daniel Andele, Félix Boucaud, Isaac Odiana) showcase after residency at La Seine Musicale.",
    descriptionFr:
      "Showcase du Blackmany Trio (Daniel Andele, Félix Boucaud, Isaac Odiana) après résidence à La Seine Musicale.",
    status: "past",
  },
  {
    id: "defense-jazz-2026-06",
    name: "Blackmany Trio — Jazz à La Défense",
    nameFr: "Blackmany Trio — Jazz à La Défense",
    project: "Blackmany Trio",
    startDate: "2026-06-20",
    time: "16:30",
    venue: "La Défense Jazz Festival",
    city: "Boulogne-Billancourt",
    country: "FR",
    description:
      "Festival appearance with Blackmany Trio at Jazz à La Défense.",
    descriptionFr:
      "Passage festivalier avec le Blackmany Trio à Jazz à La Défense.",
    status: "past",
  },
];

export function upcomingConcerts() {
  return concerts
    .filter((c) => c.status === "upcoming")
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export function pastConcerts() {
  return concerts
    .filter((c) => c.status === "past")
    .sort((a, b) => b.startDate.localeCompare(a.startDate));
}
