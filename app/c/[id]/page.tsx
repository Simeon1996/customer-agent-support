import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { ConversationView } from "@/components/convo/ConversationView";

export default async function ConversationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <AppShell>
      <div className="flex items-center border-b border-border bg-canvas/70 px-5 py-2.5 backdrop-blur">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={14} /> Back to inbox
        </Link>
      </div>
      <ConversationView id={id} />
    </AppShell>
  );
}
