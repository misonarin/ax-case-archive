import { redirect } from "next/navigation";

export default function LegacyCaseDetailPage({
  params,
}: {
  params: { id: string };
}) {
  redirect(`/ax-cases/${params.id}`);
}
