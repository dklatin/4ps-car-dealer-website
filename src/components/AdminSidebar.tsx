"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Car,
  Inbox,
  PlusCircle,
  ArrowLeft,
} from "lucide-react";

const links = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "All Vehicles", href: "/admin/vehicles", icon: Car },
  { name: "Add Vehicle", href: "/admin/vehicles/add", icon: PlusCircle },
  { name: "Submissions", href: "/admin/submissions", icon: Inbox },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen gradient-bg text-white flex flex-col">
      <div className="p-6 border-b border-primary-600">
        <h2 className="text-xl font-bold text-accent-400">Admin Panel</h2>
        <p className="text-sm text-primary-300 mt-1">4P&apos;s Car Dealer</p>
      </div>

      <nav className="flex-1 py-6">
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-3 px-6 py-3 text-sm font-medium transition-all ${
                isActive
                  ? "bg-white/10 text-accent-400 border-r-4 border-accent-400"
                  : "text-primary-200 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={20} />
              {link.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-primary-600">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-primary-300 hover:text-white transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Website
        </Link>
      </div>
    </aside>
  );
}
