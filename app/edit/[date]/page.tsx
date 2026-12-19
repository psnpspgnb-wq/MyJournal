import { EditEntry } from "../../components/EditEntry";

export function generateStaticParams() {
  return [{ date: "2026-03-08" }];
}

export default async function EditByDate({
  params,
}: {
  params: Promise<{ date: string }>;
}) {
  const { date } = await params;
  return <EditEntry date={date} />;
}
