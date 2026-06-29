import { AppShell } from "@/components/shell/AppShell";
import { InboxView } from "@/components/inbox/InboxView";

export default function Page() {
  return (
    <AppShell>
      <InboxView />
    </AppShell>
  );
}
