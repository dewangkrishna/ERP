"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const Sidebar = () => {
  const pathname = usePathname();

  const navItems = [
    { label: "Dashboard", href: "/", icon: "D" },
    { label: "Labor Listing", href: "/employees", icon: "L" },
    { label: "Shift Planner", href: "/shifts", icon: "S" },
    { label: "Payroll", href: "/payroll", icon: "P" },
  ];

  return (
    <aside className="w-[260px] min-w-[260px] h-screen sticky top-0 bg-bg-dark border-r border-border-color px-6 py-8 flex flex-col z-[100]">
      <div className="mb-12">
        <span className="gradient-text font-heading text-2xl font-bold tracking-tight">BuildForce</span>
        <div className="text-xs text-text-secondary uppercase tracking-widest mt-1">Labor Management</div>
      </div>

      <nav className="flex flex-col gap-2 flex-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-4 px-4 py-3 rounded-lg font-medium transition-all duration-200 no-underline ${
                isActive
                  ? "bg-amber-10 text-accent-amber border-r-2 border-accent-amber"
                  : "text-text-secondary hover:bg-white-3 hover:text-text-primary"
              }`}
            >
              <span
                className={`w-6 h-6 flex items-center justify-center rounded-md text-xs font-bold ${
                  isActive ? "bg-accent-amber text-black" : "bg-white-5"
                }`}
              >
                {item.icon}
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-border-color">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-accent-amber text-black rounded-[10px] flex items-center justify-center font-bold text-sm">
            JD
          </div>
          <div className="flex flex-col">
            <div className="text-sm font-semibold text-text-primary">John Doe</div>
            <div className="text-[0.7rem] text-text-secondary">Site Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
