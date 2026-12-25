import { ToastProvider } from "@/components/ui/Toast";
import { AgriPortalShell } from "@/features/layout";
import { RouteGuard } from "@/features/layout/RouteGuard";
import { RouteTransition } from "@/components/motion";
import { QueryProvider } from "@/components/providers/QueryProvider";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <ToastProvider>
        <RouteGuard>
          <AgriPortalShell>
            <RouteTransition>{children}</RouteTransition>
          </AgriPortalShell>
        </RouteGuard>
      </ToastProvider>
    </QueryProvider>
  );
}
