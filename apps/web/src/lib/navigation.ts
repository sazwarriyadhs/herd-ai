import {
  Activity, BrainCircuit, Building2, Cloud, Dna, HeartPulse,
  LayoutDashboard, PawPrint, Settings2, ShieldCheck, Users, Wheat,
  type LucideIcon,
} from "lucide-react";

export type NavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type NavigationGroup = {
  heading: string;
  items: NavigationItem[];
};

export const navigation: NavigationGroup[] = [
  {
    heading: "WORKSPACE",
    items: [
      { label: "Overview", href: "/overview", icon: LayoutDashboard },
      { label: "Livestock", href: "/livestock", icon: PawPrint },
      { label: "Farm Operations", href: "/farms", icon: Building2 },
      { label: "Health & Welfare", href: "/health", icon: HeartPulse },
      { label: "Nutrition & Growth", href: "/nutrition", icon: Wheat },
      { label: "Breeding & Genetics", href: "/breeding", icon: Dna },
    ],
  },
  {
    heading: "INTELLIGENCE",
    items: [
      { label: "AI Intelligence", href: "/intelligence", icon: BrainCircuit },
      { label: "Climate Intelligence", href: "/climate", icon: Cloud },
      { label: "Traceability", href: "/traceability", icon: ShieldCheck },
      { label: "Business Analytics", href: "/analytics", icon: Activity },
    ],
  },
  {
    heading: "MANAGEMENT",
    items: [
      { label: "Team & Access", href: "/team", icon: Users },
      { label: "Settings", href: "/settings", icon: Settings2 },
    ],
  },
];
