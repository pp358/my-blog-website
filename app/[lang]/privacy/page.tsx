import { policyMetadata, StaticPage } from "@/components/StaticPage";

export function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return policyMetadata("privacy", params);
}

export default function Page({ params }: { params: Promise<{ lang: string }> }) {
  return <StaticPage page="privacy" params={params} />;
}
