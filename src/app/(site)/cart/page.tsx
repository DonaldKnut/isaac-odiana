import { CartPageClient } from "@/components/cart-page-client";
import { PageHero } from "@/components/page-hero";
import { studioMedia } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cart",
  description: "Review your Isaac Odiana studio cart before secure checkout.",
  path: "/cart",
  image: studioMedia.gift,
  noIndex: true,
});

type PageProps = {
  searchParams: Promise<{
    success?: string;
    cancelled?: string;
    order?: string;
  }>;
};

export default async function CartPage({ searchParams }: PageProps) {
  const params = await searchParams;

  return (
    <>
      <PageHero page="cart" image={studioMedia.gift} />
      <CartPageClient
        success={params.success === "1"}
        cancelled={params.cancelled === "1"}
        orderId={params.order}
      />
    </>
  );
}
