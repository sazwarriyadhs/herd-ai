"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  BrainCircuit,
  Building2,
  Cloud,
  Database,
  Dna,
  HeartPulse,
  PawPrint,
  Plus,
  Search,
  ShieldCheck,
  Users,
  Wheat,
} from "lucide-react";

import { findModule, modules } from "@/lib/modules";

const domainConfig = {
  livestock: {
    eyebrow: "HERD MANAGEMENT",
    headline: "Know every animal. Understand every herd.",
    description: "Manage animal identities, herd composition and lifecycle records across your livestock operations.",
    icon: PawPrint,
    metrics: ["Registered animals", "Active groups", "Identification coverage", "Lifecycle records"],
    workflows: [
      ["Animal registry", "Centralized animal identities, species and individual records."],
      ["Herd organization", "Group animals by production stage, location and operational purpose."],
      ["Identification", "Prepare RFID, QR and other animal identification integrations."],
      ["Lifecycle management", "Follow animal events and lifecycle history."],
    ],
    focus: "Animal intelligence",
    emptyTitle: "Your animal registry is waiting",
    emptyDescription: "Connect an authorized livestock data source or configure your registry to see animal records.",
  },
  farms: {
    eyebrow: "FARM OPERATIONS",
    headline: "Bring every farm operation into one workspace.",
    description: "Organize farm locations, facilities, pastures and operational equipment.",
    icon: Building2,
    metrics: ["Registered farms", "Operational facilities", "Pasture locations", "Equipment records"],
    workflows: [
      ["Farm directory", "Manage farm profiles, ownership and regional information."],
      ["Barns & facilities", "Organize barns, pens and livestock housing."],
      ["Pasture management", "Prepare pasture locations and grazing structures."],
      ["Equipment", "Maintain operational equipment and asset records."],
    ],
    focus: "Farm infrastructure",
    emptyTitle: "No farm locations connected",
    emptyDescription: "Farm records will appear when your organization and farm data sources are configured.",
  },
  health: {
    eyebrow: "ANIMAL HEALTH & WELFARE",
    headline: "Build a complete picture of animal health.",
    description: "Coordinate health histories, vaccinations, treatments and veterinary workflows.",
    icon: HeartPulse,
    metrics: ["Health records", "Vaccination coverage", "Treatment history", "Veterinary reviews"],
    workflows: [
      ["Health records", "Maintain individual health histories and clinical observations."],
      ["Vaccination programs", "Organize vaccination schedules and administration records."],
      ["Treatments", "Track treatment plans, products and withdrawal information."],
      ["Veterinary coordination", "Prepare workflows for authorized veterinary professionals."],
    ],
    focus: "Health & welfare monitoring",
    emptyTitle: "Health records are not connected",
    emptyDescription: "Animal health information will appear after authorized health records are integrated.",
  },
  nutrition: {
    eyebrow: "NUTRITION & GROWTH",
    headline: "Connect feeding strategies with animal performance.",
    description: "Organize feed resources, ration formulation, feeding plans and growth measurements.",
    icon: Wheat,
    metrics: ["Feed resources", "Ration formulations", "Growth measurements", "Performance records"],
    workflows: [
      ["Feed management", "Organize feed ingredients, suppliers and nutritional specifications."],
      ["Ration formulation", "Prepare ration specifications for different species and production groups."],
      ["Growth monitoring", "Record weight measurements and average daily gain."],
      ["Nutrition intelligence", "Prepare data for evidence-based nutrition analysis."],
    ],
    focus: "Nutrition performance",
    emptyTitle: "No nutrition records available",
    emptyDescription: "Feed, ration and growth information will appear after the relevant records are connected.",
  },
  breeding: {
    eyebrow: "BREEDING & GENETICS",
    headline: "Make reproduction and genetics more measurable.",
    description: "Coordinate breeding events, pregnancy monitoring, birth records and genetic information.",
    icon: Dna,
    metrics: ["Breeding events", "Pregnancy records", "Birth records", "Genetic profiles"],
    workflows: [
      ["Reproduction", "Maintain breeding events and reproductive histories."],
      ["Pregnancy monitoring", "Organize pregnancy checks and gestation records."],
      ["Birth management", "Register offspring identities and maternal records."],
      ["Genetics", "Prepare pedigree, breed and genetic trait information."],
    ],
    focus: "Reproductive performance",
    emptyTitle: "Breeding data is not connected",
    emptyDescription: "Reproduction and genetic information will appear when authorized records are available.",
  },
  intelligence: {
    eyebrow: "HERD AI INTELLIGENCE",
    headline: "An intelligence layer grounded in operational data.",
    description: "Coordinate specialized AI agents, model providers and human-reviewed decision support.",
    icon: BrainCircuit,
    metrics: ["Configured agents", "Connected providers", "Evaluation status", "Review workflows"],
    workflows: [
      ["AI agent management", "Configure agent capabilities, permissions and orchestration."],
      ["Health intelligence", "Prepare health screening and risk prioritization workflows."],
      ["Nutrition intelligence", "Prepare nutrition analysis and feeding recommendation workflows."],
      ["Computer vision", "Prepare image and video analysis integrations."],
    ],
    focus: "AI orchestration",
    emptyTitle: "AI intelligence is not configured",
    emptyDescription: "Connect an AI provider and authorized data sources before enabling analysis.",
  },
  climate: {
    eyebrow: "CLIMATE INTELLIGENCE",
    headline: "Understand the environment around every farm.",
    description: "Prepare weather, environmental sensor and alert integrations for farm-level monitoring.",
    icon: Cloud,
    metrics: ["Weather sources", "Connected sensors", "Environmental alerts", "Monitored locations"],
    workflows: [
      ["Weather intelligence", "Prepare weather data integration by farm location."],
      ["IoT sensors", "Register environmental devices and monitor connectivity."],
      ["Environmental alerts", "Configure thresholds and review environmental events."],
      ["Climate history", "Prepare historical observations for operational analysis."],
    ],
    focus: "Environmental monitoring",
    emptyTitle: "No environmental data connected",
    emptyDescription: "Weather and sensor observations will appear after approved integrations are configured.",
  },
  traceability: {
    eyebrow: "TRACEABILITY & COMPLIANCE",
    headline: "Make every movement and record auditable.",
    description: "Prepare animal movement histories, certification evidence and operational audit trails.",
    icon: ShieldCheck,
    metrics: ["Movement records", "Active certifications", "Audit events", "Traceable identities"],
    workflows: [
      ["Animal movements", "Maintain origin, destination and transfer histories."],
      ["Certifications", "Organize certification evidence, issuers and validity."],
      ["Audit trail", "Review traceable changes and operational events."],
      ["Supply chain history", "Prepare connected livestock histories across facilities."],
    ],
    focus: "Trusted records",
    emptyTitle: "Traceability records are unavailable",
    emptyDescription: "Movement and compliance information requires connected, authorized operational records.",
  },
  analytics: {
    eyebrow: "BUSINESS ANALYTICS",
    headline: "Connect operational performance with business outcomes.",
    description: "Prepare financial and operational reporting from verified inventory, purchasing, sales and expense data.",
    icon: Activity,
    metrics: ["Inventory records", "Procurement records", "Sales records", "Financial reporting"],
    workflows: [
      ["Inventory", "Organize supplies, stock levels and inventory movements."],
      ["Procurement", "Prepare supplier and purchase order records."],
      ["Sales", "Manage commercial records and livestock sales information."],
      ["Profitability", "Prepare financial analysis from connected revenue and cost sources."],
    ],
    focus: "Business performance",
    emptyTitle: "Business data is not connected",
    emptyDescription: "Reports will become available when verified operational and financial sources are connected.",
  },
  team: {
    eyebrow: "TEAM & ACCESS",
    headline: "Organize people, roles and operational access.",
    description: "Prepare organization membership, permission boundaries and multi-branch access.",
    icon: Users,
    metrics: ["Organization members", "Configured roles", "Branches", "Access policies"],
    workflows: [
      ["Team directory", "Manage organization members and account assignments."],
      ["Roles & permissions", "Prepare role-based access and permission policies."],
      ["Branches", "Organize regional branches and operational scopes."],
      ["Access governance", "Prepare auditable access management."],
    ],
    focus: "Organization governance",
    emptyTitle: "Organization access is not configured",
    emptyDescription: "Member and permission records require an authenticated organization workspace.",
  },
  settings: {
    eyebrow: "PLATFORM CONFIGURATION",
    headline: "Configure HERD AI for your organization.",
    description: "Prepare regional preferences, external integrations and security policies.",
    icon: ShieldCheck,
    metrics: ["Regional settings", "Integrations", "Security policies", "Platform services"],
    workflows: [
      ["Localization", "Configure languages, regional formats, units and currencies."],
      ["Integrations", "Prepare Oracle, ORDS, IoT and external service connections."],
      ["Security", "Configure authentication and security policies."],
      ["Organization settings", "Manage platform preferences and configuration scope."],
    ],
    focus: "Platform administration",
    emptyTitle: "Platform configuration is pending",
    emptyDescription: "Configuration changes require connected services and an authenticated organization.",
  },
} as const;

export function DomainWorkspace({ slug }: { slug: string }) {
  const definition = findModule(slug);
  const root = slug.split("/")[0] as keyof typeof domainConfig;
  const config = domainConfig[root];

  const [query, setQuery] = useState("");
  const [activeWorkflow, setActiveWorkflow] = useState(0);
  const [notice, setNotice] = useState("");

  const domainModules = useMemo(
    () => modules.filter((item) =>
      item.slug === root || item.slug.startsWith(`${root}/`)
    ),
    [root],
  );

  if (!definition || !config) return null;

  const Icon = config.icon;
  const filteredColumns = definition.columns.filter((column) =>
    column.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="domain-page">
      <div className="domain-breadcrumb">
        <Link href="/overview">Workspace</Link>
        <span>/</span>
        <span>{definition.category}</span>
        <span>/</span>
        <strong>{definition.title}</strong>
      </div>

      <section className="domain-hero">
        <div className="domain-hero-copy">
          <div className="domain-eyebrow">
            <span className="domain-eyebrow-dot" />
            {config.eyebrow}
          </div>
          <h1>{config.headline}</h1>
          <p>{config.description}</p>
          <div className="domain-hero-meta">
            <span><Database size={14} /> Data source not connected</span>
            <span><ShieldCheck size={14} /> Access configuration pending</span>
          </div>
        </div>
        <div className="domain-hero-symbol">
          <Icon size={48} strokeWidth={1.25} />
          <span>{config.focus}</span>
        </div>
      </section>

      <section className="domain-metrics">
        {config.metrics.map((metric, index) => (
          <article className="domain-metric-card" key={metric}>
            <div className="domain-metric-top">
              <span>0{index + 1}</span>
              <Database size={15} />
            </div>
            <strong>{metric}</strong>
            <div className="domain-metric-value">—</div>
            <small>Awaiting connected data</small>
          </article>
        ))}
      </section>

      <section className="domain-section">
        <div className="domain-section-heading">
          <div>
            <span className="domain-section-kicker">OPERATIONAL WORKSPACE</span>
            <h2>{config.focus}</h2>
            <p>Explore the capabilities available in this domain.</p>
          </div>
          <span className="domain-count">{config.workflows.length} capabilities</span>
        </div>

        <div className="domain-workflow-layout">
          <div className="domain-workflow-list">
            {config.workflows.map(([title, description], index) => (
              <button
                type="button"
                key={title}
                className={`domain-workflow-item ${activeWorkflow === index ? "active" : ""}`}
                onClick={() => setActiveWorkflow(index)}
              >
                <span className="domain-workflow-number">0{index + 1}</span>
                <span className="domain-workflow-text">
                  <strong>{title}</strong>
                  <small>{description}</small>
                </span>
                <ArrowUpRight size={16} />
              </button>
            ))}
          </div>

          <article className="domain-workflow-detail">
            <span className="domain-section-kicker">SELECTED CAPABILITY</span>
            <div className="domain-detail-icon"><Icon size={25} /></div>
            <h3>{config.workflows[activeWorkflow][0]}</h3>
            <p>{config.workflows[activeWorkflow][1]}</p>
            <div className="domain-detail-status">
              <span />
              Service integration required
            </div>
          </article>
        </div>
      </section>

      <section className="domain-section">
        <div className="domain-section-heading">
          <div>
            <span className="domain-section-kicker">MODULE DIRECTORY</span>
            <h2>{definition.title}</h2>
            <p>Navigate the modules within this operational domain.</p>
          </div>
        </div>

        <div className="domain-module-grid">
          {domainModules.map((item) => (
            <Link
              href={`/${item.slug}`}
              key={item.slug}
              className={`domain-module-link ${item.slug === slug ? "active" : ""}`}
            >
              <span>
                <strong>{item.title}</strong>
                <small>{item.description}</small>
              </span>
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
      </section>

      <section className="domain-record-panel">
        <div className="domain-record-heading">
          <div>
            <span className="domain-section-kicker">CONNECTED DATA</span>
            <h2>{definition.entity} records</h2>
            <p>{config.emptyDescription}</p>
          </div>
          <button
            type="button"
            className="domain-add-button"
            onClick={() => setNotice("Record creation is not enabled. Connect the backend and configure permissions first.")}
          >
            <Plus size={16} /> Add {definition.entity}
          </button>
        </div>

        <div className="domain-table-toolbar">
          <label>
            <Search size={16} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Search ${definition.entity.toLowerCase()} fields...`}
            />
          </label>
          <span>0 connected records</span>
        </div>

        <div className="domain-table-scroll">
          <table>
            <thead>
              <tr>
                {filteredColumns.map((column) => (
                  <th key={column}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={Math.max(filteredColumns.length, 1)}>
                  <div className="domain-empty-state">
                    <div className="domain-empty-icon"><Database size={24} /></div>
                    <h3>{config.emptyTitle}</h3>
                    <p>{config.emptyDescription}</p>
                    <span>No simulated or fabricated records are displayed.</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {notice && (
        <div className="domain-notice" role="status">
          {notice}
          <button type="button" onClick={() => setNotice("")}>Dismiss</button>
        </div>
      )}
    </section>
  );
}