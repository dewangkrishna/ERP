"use client";

import { useState } from "react";
import StatCard from "@/components/StatCard";
import Modal from "@/components/Modal";
import DeploymentForm from "@/components/DeploymentForm";

export default function Dashboard() {
  const [deployments, setDeployments] = useState([
    { id: 1, site: "Skyline Towers", labor: 45, status: "Active", shift: "Morning" },
    { id: 2, site: "Metro Bridge", labor: 120, status: "Active", shift: "Day" },
    { id: 3, site: "Harbor Docks", labor: 32, status: "Pending", shift: "Night" },
    { id: 4, site: "Green Valley", labor: 28, status: "Completed", shift: "Morning" },
  ]);

  const stats = [
    { label: "Total Laborers", value: "1,248", trend: "+12%", trendType: "positive" as const, icon: "👤" },
    { label: "Active Deployments", value: deployments.filter((d) => d.status === "Active").length * 210, trend: "+5%", trendType: "positive" as const, icon: "🏗️" },
    { label: "Weekly Payroll", value: "$42.5k", trend: "-2%", trendType: "negative" as const, icon: "💰" },
    { label: "Safety Alerts", value: "3", trend: "Critical", trendType: "negative" as const, icon: "⚠️" },
  ];

  return (
    <div className="flex flex-col gap-10">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div>
          <h1 className="gradient-text text-3xl font-bold mb-1">Operations Dashboard</h1>
          <p className="text-text-secondary text-sm">Monday, April 13, 2026</p>
        </div>
      </header>

      {/* Stats Grid */}
      <section className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6">
        {stats.map((stat, i) => (
          <StatCard key={i} {...stat} />
        ))}
      </section>

      {/* Main Grid */}
      <section className="grid grid-cols-[2fr_1fr] gap-6 max-[1024px]:grid-cols-1">
        {/* Deployments Table */}
        <div className="glass-card p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-heading text-xl font-semibold">Active Site Deployments</h2>
            <button className="bg-transparent border-none text-accent-amber text-sm font-medium cursor-pointer">
              View All
            </button>
          </div>
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="text-left text-xs text-text-secondary uppercase tracking-[0.05em] pb-4 border-b border-border-color">Project Site</th>
                <th className="text-left text-xs text-text-secondary uppercase tracking-[0.05em] pb-4 border-b border-border-color">Labor Count</th>
                <th className="text-left text-xs text-text-secondary uppercase tracking-[0.05em] pb-4 border-b border-border-color">Shift</th>
                <th className="text-left text-xs text-text-secondary uppercase tracking-[0.05em] pb-4 border-b border-border-color">Status</th>
              </tr>
            </thead>
            <tbody>
              {deployments.map((d) => (
                <tr key={d.id}>
                  <td className="py-4 text-sm font-semibold text-text-primary border-b border-[rgba(255,255,255,0.03)]">{d.site}</td>
                  <td className="py-4 text-sm text-text-primary border-b border-[rgba(255,255,255,0.03)]">{d.labor} workers</td>
                  <td className="py-4 text-sm text-text-primary border-b border-[rgba(255,255,255,0.03)]">{d.shift}</td>
                  <td className="py-4 text-sm border-b border-[rgba(255,255,255,0.03)]">
                    <span className={`status-badge status-${d.status.toLowerCase()}`}>{d.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Activity Feed */}
        <div className="glass-card p-6">
          <h2 className="font-heading text-xl font-semibold mb-6">Recent Activity</h2>
          <div className="flex flex-col gap-6">
            <div className="flex gap-4 items-start">
              <div className="w-2 h-2 rounded-full bg-accent-amber mt-1.5 shrink-0"></div>
              <div>
                <p className="text-sm text-text-primary mb-1">
                  <strong className="text-accent-amber">John Smith</strong> joined &quot;Skyline Towers&quot;
                </p>
                <span className="text-xs text-text-secondary">2 mins ago</span>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-2 h-2 rounded-full bg-accent-amber mt-1.5 shrink-0"></div>
              <div>
                <p className="text-sm text-text-primary mb-1">
                  Payroll finalized for <strong className="text-accent-amber">Batch #42</strong>
                </p>
                <span className="text-xs text-text-secondary">1 hour ago</span>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-2 h-2 rounded-full bg-red-glow mt-1.5 shrink-0 shadow-red-glow"></div>
              <div>
                <p className="text-sm text-text-primary mb-1">
                  Heavy rain warning for <strong className="text-accent-amber">Metro Bridge</strong>
                </p>
                <span className="text-xs text-text-secondary">3 hours ago</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
