import type { ReactNode } from "react";
import { Sidebar } from "@/components/navigation/sidebar";
import { Bell, Search } from "lucide-react";
import "./platform.css";

export default function PlatformLayout({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <section className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <span>HERD AI</span>
            <span className="crumb-divider">/</span>
            <strong>Global Livestock Intelligence</strong>
          </div>
          <div className="topbar-right">
            <span className="connection-state">
              <span className="connection-dot" />
              Backend not connected
            </span>
            <button className="topbar-icon" type="button" aria-label="Search">
              <Search size={17} />
            </button>
            <button className="topbar-icon" type="button" aria-label="Notifications">
              <Bell size={17} />
            </button>
            <span className="topbar-avatar">U</span>
          </div>
        </header>
        <main className="platform-content">{children}</main>
      </section>
    </div>
  );
}
