import {
  BarChart3,
  CreditCard,
  LayoutDashboard,
  Package,
  Receipt,
  Rocket,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  badge?: string;
}

export const primaryNav: NavItem[] = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/sales", label: "Sales", icon: BarChart3 },
  { to: "/products", label: "Products", icon: Package },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/transactions", label: "Transactions", icon: Receipt },
];

export const growthNav: NavItem[] = [
  { to: "/growth", label: "Growth", icon: Rocket, badge: "PLG" },
  { to: "/billing", label: "Plan & billing", icon: CreditCard },
];
