"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Modal from "@/components/Modal";
import DeploymentForm from "@/components/DeploymentForm";
import ShiftForm from "@/components/ShiftForm";
import { mockStore, Deployment, Shift } from "@/lib/mockData";

export default function ShiftsPage() {
  const [deployments, setDeployments] = useState<any[]>([]);
  const [shifts, setShifts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [isDeploymentModalOpen, setIsDeploymentModalOpen] = useState(false);
  const [isShiftModalOpen, setIsShiftModalOpen] = useState(false);
  const [activeDeploymentId, setActiveDeploymentId] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [dRes, sRes] = await Promise.all([
        fetch('/api/deployments'),
        fetch('/api/shifts')
      ]);
      const [dData, sData] = await Promise.all([dRes.json(), sRes.json()]);
      setDeployments(dData);
      setShifts(sData);
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateDeployment = async (data: any) => {
    const newD = {
      site: data.site,
      manager: "Unassigned",
      status: "Initializing",
      color: "#60a5fa",
    };
    
    try {
      const res = await fetch('/api/deployments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newD)
      });
      if (res.ok) {
        fetchData();
        setIsDeploymentModalOpen(false);
      }
    } catch (error) {
      console.error("Failed to create deployment:", error);
    }
  };

  const handleCreateShift = async (data: any) => {
    if (activeDeploymentId === null) return;
    const newS = {
      deploymentId: activeDeploymentId,
      shiftType: data.shiftType,
      payMode: data.payMode,
      clientPayAmount: data.clientPayAmount,
      companyPayAmount: data.companyPayAmount,
      employees: data.selectedEmployees,
      fromDate: data.fromDate,
      toDate: data.toDate,
    };

    try {
      const res = await fetch('/api/shifts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newS)
      });
      if (res.ok) {
        fetchData();
        setIsShiftModalOpen(false);
        setActiveDeploymentId(null);
      }
    } catch (error) {
      console.error("Failed to create shift:", error);
    }
  };

  const openShiftModal = (deploymentId: string) => {
    setActiveDeploymentId(deploymentId);
    setIsShiftModalOpen(true);
  };

  return (
    <div className="flex flex-col gap-10">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div>
          <h1 className="gradient-text text-3xl font-bold">Shift &amp; Work Management</h1>
          <p className="text-text-secondary text-sm mt-1">Dispatch and monitor labor across active sites</p>
        </div>
        <button
          className="bg-accent-amber text-black border-none px-5 py-3 rounded-lg font-semibold cursor-pointer transition-all duration-200 hover:bg-accent-amber-hover"
          onClick={() => setIsDeploymentModalOpen(true)}
        >
          New Deployment
        </button>
      </header>

      {/* Deployment Cards Grid */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-6">
        {deployments.map((deployment) => {
          const deploymentShifts = shifts.filter((s) => s.deploymentId === deployment._id);
          const totalWorkers = deploymentShifts.reduce((acc, s) => acc + s.employees.length, 0);

          return (
            <div key={deployment._id} className="glass-card p-6 flex flex-col gap-6">
              {/* Card Header */}
              <div className="flex justify-between items-start">
                <h3 className="font-heading text-[1.15rem] text-text-primary">{deployment.site}</h3>
                <span
                  className="text-xs font-bold uppercase tracking-[0.05em]"
                  style={{ color: deployment.color }}
                >
                  {deployment.status}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-col gap-3">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Site Manager</span>
                  <span className="text-text-primary font-medium">{deployment.manager}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Total Workers</span>
                  <span className="text-text-primary font-medium">{totalWorkers} Assigned</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Total Shifts</span>
                  <span className="text-accent-amber font-bold">{deploymentShifts.length} Shifts</span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="flex gap-4 mt-auto">
                <button
                  className="bg-primary-gradient text-white border-none px-3 py-2 rounded-md text-xs font-semibold cursor-pointer transition-transform duration-200 hover:-translate-y-px"
                  onClick={() => openShiftModal(deployment._id)}
                >
                  + Add Shift
                </button>
                <Link 
                  href={`/shifts/${deployment._id}`}
                  className="flex-1 bg-amber-10 text-accent-amber border border-amber-20 px-3 py-2 rounded-md text-sm font-semibold cursor-pointer transition-all duration-200 hover:bg-accent-amber hover:text-black flex items-center justify-center no-underline"
                >
                  View Shifts
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modals */}
      <Modal
        isOpen={isDeploymentModalOpen}
        onClose={() => setIsDeploymentModalOpen(false)}
        title="Initialize New Site Deployment"
      >
        <DeploymentForm
          onSubmit={handleCreateDeployment}
          onCancel={() => setIsDeploymentModalOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={isShiftModalOpen}
        onClose={() => setIsShiftModalOpen(false)}
        title="Create New Shift Assignment"
      >
        <ShiftForm
          onSubmit={handleCreateShift}
          onCancel={() => setIsShiftModalOpen(false)}
        />
      </Modal>
    </div>
  );
}
