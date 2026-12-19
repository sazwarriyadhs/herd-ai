import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ModuleWorkspace } from "@/components/modules/module-workspace";
import { findModule, modules } from "@/lib/modules";

export function generateStaticParams() {
  return modules.map((item) => ({
    slug: item.slug.split("/"),
  }));
}

type ModulePageProps = {
  params: Promise<{ slug: string[] }>;
};

async function ModulePageContent({ params }: ModulePageProps) {
  const { slug } = await params;
  const path = slug.join("/");

  if (!findModule(path)) {
    notFound();
  }

  return <ModuleWorkspace slug={path} />;
}

function ModulePageFallback() {
  return (
    <div
      className="domain-workspace"
      aria-busy="true"
      style={{
        background: "transparent",
        minHeight: "100%",
      }}
    >
      <div className="domain-hero">
        <div className="domain-hero-copy">
          <span className="module-eyebrow">HERD AI PLATFORM</span>
          <h1>Loading workspace...</h1>
          <p>Preparing your livestock intelligence workspace.</p>
        </div>
      </div>
    </div>
  );
}

export default function ModulePage({ params }: ModulePageProps) {
  return (
    <Suspense fallback={<ModulePageFallback />}>
      <ModulePageContent params={params} />
    </Suspense>
  );
}