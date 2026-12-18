import { ProductType, type PrismaClient } from "@prisma/client";

export const PLACEHOLDER_BOOK_SLUGS = ["letters-from-the-studio", "night-rehearsals"];

const queenCover =
  "https://res.cloudinary.com/ddgzzjp4x/image/upload/v1796919639/Another_One_Bites_the_Dust_Isaac_Odiana_qqwfpr.png";

export const queenTranscription = {
  slug: "another-one-bites-the-dust-queen-drum-transcription",
  title: "Another One Bites the Dust — Queen Drum Transcription",
  titleFr: "Another One Bites the Dust — Transcription batterie (Queen)",
  description:
    "Note-for-note drum transcription of Queen's Another One Bites the Dust. Digital PDF — purchase unlocks your private download. No free preview.",
  descriptionFr:
    "Transcription batterie note à note de Another One Bites the Dust (Queen). PDF numérique — l’achat débloque le téléchargement privé. Pas d’aperçu gratuit.",
  type: ProductType.BOOK_DIGITAL,
  priceCents: 1400,
  currency: "EUR",
  coverUrl: queenCover,
  images: [queenCover],
  stock: null,
  digitalUrl: "private:another-one-bites-the-dust-queen-drum-transcription.pdf",
  published: true,
};

let ensured: Promise<void> | null = null;

/** Hides scaffold books and makes sure the paid transcription exists, without overwriting admin edits. */
export function ensureBookCatalogue(prisma: PrismaClient) {
  ensured ??= (async () => {
    await prisma.product.updateMany({
      where: { slug: { in: PLACEHOLDER_BOOK_SLUGS }, published: true },
      data: { published: false },
    });
    await prisma.product.upsert({
      where: { slug: queenTranscription.slug },
      update: {},
      create: queenTranscription,
    });
  })().catch((error) => {
    ensured = null;
    console.error("ensureBookCatalogue failed", error);
  });
  return ensured;
}
