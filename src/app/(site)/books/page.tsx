import { ProductType } from "@prisma/client";
import { PageHero } from "@/components/page-hero";
import { ProductCatalogue } from "@/components/product-catalogue";
import { ensureBookCatalogue } from "@/lib/catalogue-defaults";
import { studioMedia } from "@/lib/media";
import { prisma } from "@/lib/prisma";
import { getPublishedProductCards } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Books | Writing from the Studio",
  description:
    "Books and drum transcriptions by Isaac Odiana — pay with Stripe, then download digital PDFs. No free preview.",
  path: "/books",
  image: studioMedia.writing,
  keywords: [
    "Isaac Odiana books",
    "Isaac Odiana livre",
    "drum transcription",
    "Queen drum chart",
  ],
});

export default async function BooksPage() {
  await ensureBookCatalogue(prisma);
  const books = await getPublishedProductCards([
    ProductType.BOOK_PHYSICAL,
    ProductType.BOOK_DIGITAL,
  ]);

  return (
    <>
      <PageHero page="books" image={studioMedia.writing} />
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <ProductCatalogue products={books} emptyKey="books" />
      </section>
    </>
  );
}
