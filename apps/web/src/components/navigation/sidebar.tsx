"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Sparkles } from "lucide-react";
import { navigation } from "@/lib/navigation";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <Link href="/overview" className="brand">
        <Image
          src="/branding/herdai_logo.png"
          alt="HERD AI"
          width={310}
          height={152}
          priority
          className="brand-logo"
        />
        <span className="brand-caption">THE INTELLIGENCE BEHIND EVERY HERD</span>
      </Link>

      <button className="workspace-select" type="button">
        <span className="workspace-avatar">H</span>
        <span className="workspace-name">
          <strong>HERD AI Workspace</strong>
          <small>Organization setup required</small>
        </span>
        <ChevronDown size={15} />
      </button>

      <nav className="navigation" aria-label="Main navigation">
        {navigation.map((group) => (
          <div className="nav-group" key={group.heading}>
            <p className="nav-heading">{group.heading}</p>
            {group.items.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href ||
                (item.href !== "/overview" && pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${active ? "selected" : ""} ${
                    item.href === "/intelligence" ? "ai-nav-link" : ""
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon size={17} strokeWidth={1.8} />
                  <span>{item.label}</span>
                  {item.href === "/intelligence" && <span className="nav-spark">✦</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="help-card">
          <div className="help-icon"><Sparkles size={17} /></div>
          <strong>Explore HERD AI</strong>
          <p>Discover intelligent tools for modern livestock operations.</p>
          <Link href="/intelligence">
            Explore platform <ArrowUpRight size={13} />
          </Link>
        </div>
        <div className="profile">
          <div className="profile-avatar">U</div>
          <div className="profile-text">
            <strong>Workspace User</strong>
            <small>Account not configured</small>
          </div>
          <ChevronDown size={15} />
        </div>
      </div>
    </aside>
  );
}
