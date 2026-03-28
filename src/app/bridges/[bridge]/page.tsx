import { redirect } from 'next/navigation';

export default async function BridgeDetailPage({
  params,
}: {
  params: Promise<{ bridge: string }>;
}) {
  const { bridge } = await params;
  redirect(`/${bridge}`);
}
