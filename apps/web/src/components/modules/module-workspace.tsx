import { OverviewView } from "@/components/modules/views/overview-view";
import { DomainWorkspace } from "@/components/modules/domain-workspace";

export function ModuleWorkspace({ slug }: { slug: string }) {
  if (slug === "overview") {
    return <OverviewView />;
  }

  return <DomainWorkspace slug={slug} />;
}