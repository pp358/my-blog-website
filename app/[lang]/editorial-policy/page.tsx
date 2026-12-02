import { policyMetadata, StaticPage } from "@/components/StaticPage";

export function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return policyMetadata("editorial", params);
}

export default function Page({ params }: { params: Promise<{ lang: string }> }) {
  return <StaticPage page="editorial" params={params} />;
}
