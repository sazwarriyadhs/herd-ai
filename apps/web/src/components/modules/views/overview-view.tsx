import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Building2,
  Cloud,
  Dna,
  HeartPulse,
  Leaf,
  PawPrint,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Wifi,
  Wheat,
} from "lucide-react";

const metrics = [
  { label: "Total Livestock", icon: PawPrint, detail: "Animal registry not connected" },
  { label: "Active Farms", icon: Building2, detail: "No farm locations registered" },
  { label: "Health Monitoring", icon: HeartPulse, detail: "No health records available" },
  { label: "Growth Performance", icon: Activity, detail: "No weight records available" },
];

const setupItems = [
  ["01", "Organization profile", "Configure your organization and regional preferences."],
  ["02", "Register your farms", "Create farm locations and operational structures."],
  ["03", "Connect livestock records", "Prepare animal identities, species and herd records."],
  ["04", "Configure AI intelligence", "Connect authorized data sources and AI services."],
];

export function OverviewView() {
  return (<div className="page-content">
          <section className="hero">
            <div className="hero-copy">
              <div className="hero-eyebrow"><span /> THE INTELLIGENCE BEHIND EVERY HERD</div>
              <h1>Understand your herd.<br /><span>Shape its future.</span></h1>
              <p>
                Bring livestock data, farm operations and artificial intelligence
                together in one connected global platform.
              </p>
              <div className="hero-actions">
                <a href="#ai" className="button-primary">
                  <Sparkles size={16} /> Discover AI Intelligence <ArrowRight size={15} />
                </a>
                <a href="#setup" className="button-secondary">Set up workspace</a>
              </div>
            </div>

            <div className="hero-art" aria-hidden="true">
              <div className="art-orbit orbit-a" />
              <div className="art-orbit orbit-b" />
              <div className="art-orbit orbit-c" />
              <div className="art-core">
                <BrainCircuit size={48} strokeWidth={1.1} />
                <span>HERD AI</span>
              </div>
              <div className="art-node art-node-a"><PawPrint size={18} /></div>
              <div className="art-node art-node-b"><Leaf size={18} /></div>
              <div className="art-node art-node-c"><Dna size={18} /></div>
              <div className="art-node art-node-d"><Activity size={18} /></div>
            </div>
            <div className="hero-bottom">
              <span>ONE PLATFORM · EVERY HERD · BETTER DECISIONS</span>
              <span>GLOBAL BY DESIGN</span>
            </div>
          </section>

          <section className="section-block">
            <div className="section-title">
              <div>
                <span className="eyebrow">OPERATIONAL OVERVIEW</span>
                <h2>Your intelligence overview</h2>
                <p>Live indicators will appear when your operational data is connected.</p>
              </div>
              <span className="data-label"><span /> Awaiting data</span>
            </div>

            <div className="metrics-grid">
              {metrics.map((metric) => {
                const Icon = metric.icon;
                return (
                  <article className="metric-card" key={metric.label}>
                    <div className="metric-card-top">
                      <span className="metric-icon"><Icon size={19} /></span>
                      <span className="metric-empty">NO DATA</span>
                    </div>
                    <h3>{metric.label}</h3>
                    <div className="metric-value">—</div>
                    <p>{metric.detail}</p>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="main-grid">
            <article className="surface-card setup-card" id="setup">
              <div className="section-title">
                <div>
                  <span className="eyebrow">WORKSPACE CONFIGURATION</span>
                  <h2>Build your foundation</h2>
                  <p>Four essential steps to prepare your intelligence workspace.</p>
                </div>
              </div>
              <div className="setup-progress">
                <div><span>Configuration progress</span><strong>Not started</strong></div>
                <div className="progress-track"><span /></div>
              </div>
              <div className="setup-list">
                {setupItems.map(([number, title, description]) => (
                  <div className="setup-row" key={number}>
                    <span className="setup-number">{number}</span>
                    <div className="setup-copy">
                      <strong>{title}</strong>
                      <p>{description}</p>
                    </div>
                    <span className="pending-label">PENDING</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="ai-card" id="ai">
              <div className="ai-card-header">
                <div className="ai-emblem"><BrainCircuit size={23} /></div>
                <span className="ai-ready"><span /> CONFIGURATION REQUIRED</span>
              </div>
              <span className="ai-eyebrow">HERD AI INTELLIGENCE LAYER</span>
              <h2>More insight.<br />Better decisions.</h2>
              <p className="ai-intro">
                Specialized intelligence capabilities designed to support
                livestock operations with contextual, data-grounded insights.
              </p>
              <div className="agent-list">
                <div><HeartPulse size={16} /><span>Animal Health Intelligence</span></div>
                <div><Wheat size={16} /><span>Nutrition & Growth Intelligence</span></div>
                <div><Dna size={16} /><span>Breeding & Genetics Intelligence</span></div>
                <div><Stethoscope size={16} /><span>Veterinary Decision Support</span></div>
              </div>
              <a href="#ai" className="ai-explore">Explore AI capabilities <ArrowUpRight size={15} /></a>
              <div className="ai-watermark"><BrainCircuit size={170} strokeWidth={0.55} /></div>
            </article>
          </section>

          <section className="capability-grid">
            <article className="capability-card" id="climate">
              <span className="capability-icon"><Cloud size={20} /></span>
              <div><strong>Climate intelligence</strong><p>Environmental data integration awaits configuration.</p></div>
              <span className="capability-state">NOT CONNECTED</span>
            </article>
            <article className="capability-card" id="traceability">
              <span className="capability-icon"><ShieldCheck size={20} /></span>
              <div><strong>Traceability & compliance</strong><p>Traceability services await configuration.</p></div>
              <span className="capability-state">NOT CONNECTED</span>
            </article>
          </section>

          <footer className="footer">
            <span>© 2026 HERD AI · THE INTELLIGENCE BEHIND EVERY HERD.</span>
            <span><Wifi size={12} /> GLOBAL LIVESTOCK INTELLIGENCE PLATFORM</span>
          </footer>
        </div>

  );
}
