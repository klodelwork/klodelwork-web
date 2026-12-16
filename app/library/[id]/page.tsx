import { ebooks } from "@/data/ebooks";
import EbookDetail from "@/components/library/EbookDetail";

export function generateStaticParams() {
  return ebooks.map((ebook) => ({ id: ebook.id }));
}

export const dynamicParams = false;

export default async function EbookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <EbookDetail id={id} />;
}