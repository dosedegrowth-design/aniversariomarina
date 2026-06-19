import { notFound } from "next/navigation";
import AlbumHeader from "@/components/album-header";
import AlbumFooter from "@/components/album-footer";
import ProductDetail from "./product-detail";
import { findAlbumProduct, PRODUCTS } from "@/lib/album-products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function AlbumProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = findAlbumProduct(slug);
  if (!product) notFound();

  return (
    <main className="min-h-screen">
      <AlbumHeader />
      <ProductDetail product={product} />
      <AlbumFooter />
    </main>
  );
}
