import { ProductType, type Product } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const PRIVATE_DIGITAL_PREFIX = "private:";

function isPrivateDigitalKey(value: string | null | undefined) {
  return Boolean(value?.startsWith(PRIVATE_DIGITAL_PREFIX));
}

export type ProductCardData = {
  id: string;
  slug: string;
  title: string;
  titleFr: string | null;
  description: string;
  descriptionFr: string | null;
  type: ProductType;
  priceCents: number;
  currency: string;
  coverUrl: string | null;
  images: string[];
  stock: number | null;
  /** True when a paid download exists — never expose the raw digital URL to the client. */
  hasDigital: boolean;
};

export function getProductImages(product: {
  coverUrl?: string | null;
  images?: unknown;
}): string[] {
  let raw = product.images;
  if (typeof raw === "string") {
    try {
      raw = JSON.parse(raw);
    } catch {
      raw = [];
    }
  }
  const fromJson = Array.isArray(raw)
    ? raw.filter((item): item is string => typeof item === "string" && item.length > 0)
    : [];
  if (fromJson.length > 0) return fromJson;
  return product.coverUrl ? [product.coverUrl] : [];
}

export function toProductCard(product: Product): ProductCardData {
  const images = getProductImages(product);
  const digital = product.digitalUrl;
  return {
    id: product.id,
    slug: product.slug,
    title: product.title,
    titleFr: product.titleFr,
    description: product.description,
    descriptionFr: product.descriptionFr,
    type: product.type,
    priceCents: product.priceCents,
    currency: product.currency,
    coverUrl: images[0] ?? product.coverUrl,
    images,
    stock: product.stock,
    hasDigital: Boolean(
      digital &&
        (isPrivateDigitalKey(digital) || digital.startsWith("http")),
    ),
  };
}

export async function getPublishedProducts(types?: ProductType[]) {
  return prisma.product.findMany({
    where: {
      published: true,
      ...(types?.length ? { type: { in: types } } : {}),
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getPublishedProductCards(types?: ProductType[]) {
  const products = await getPublishedProducts(types);
  return products.map(toProductCard);
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findFirst({
    where: { slug, published: true },
  });
}

export async function getAllProducts() {
  return prisma.product.findMany({
    orderBy: { updatedAt: "desc" },
  });
}

export async function getProductById(id: string) {
  return prisma.product.findUnique({ where: { id } });
}

export function isBook(product: Product) {
  return (
    product.type === ProductType.BOOK_PHYSICAL ||
    product.type === ProductType.BOOK_DIGITAL
  );
}

export function productTypeLabel(type: ProductType) {
  switch (type) {
    case ProductType.BOOK_PHYSICAL:
      return "Physical book";
    case ProductType.BOOK_DIGITAL:
      return "E-book";
    case ProductType.MERCH:
      return "Merchandise";
  }
}
