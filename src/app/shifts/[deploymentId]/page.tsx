"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { mockStore, Deployment, Shift } from "@/lib/mockData";

export default function DeploymentShiftsPage() {
  const router = useRouter();
  const params = useParams();
  const deploymentId = params?.deploymentId as string;

  const [deployment, setDeployment] = useState<any | null>(null);
  const [shifts, setShifts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!deploymentId) return;
      try {
        setIsLoading(true);
        const [dRes, sRes] = await Promise.all([
          fetch(`/api/deployments`), // We fetch all or add a specific GET /api/deployments/[id]
          fetch(`/api/shifts?deploymentId=${deploymentId}`)
        ]);
        
        const dData = await dRes.json();
        const sData = await sRes.json();
        
        // Find specific deployment in list (or we could improve API to filter)
        const currentD = Array.isArray(dData) ? dData.find((d: any) => d._id === deploymentId) : null;
        
        setDeployment(currentD);
        setShifts(sData);
      } catch (error) {
        console.error("Failed to fetch deployment shifts:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [deploymentId]);

  if (!deployment) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <h2 className="text-xl text-text-primary mb-4 text-center font-heading">Deployment not found</h2>
        <button 
          onClick={() => router.push('/shifts')}
          className="bg-accent-amber text-black px-6 py-3 rounded-lg font-bold"
        >
          Back to Overall Shifts
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Breadcrumb & Header */}
      <div className="flex flex-col gap-4">
        <Link 
          href="/shifts" 
          className="text-accent-amber text-sm font-semibold flex items-center gap-2 no-underline hover:underline"
        >
          ← Back to Deployments
        </Link>
        <div className="flex justify-between items-end">
          <div>
            <h1 className="gradient-text text-3xl font-bold">{deployment.site}</h1>
            <p className="text-text-secondary text-sm mt-1">
              Manager: <span className="text-text-primary font-medium">{deployment.manager}</span> • 
              Status: <span style={{ color: deployment.color }} className="font-bold ml-1 uppercase text-xs">{deployment.status}</span>
            </p>
          </div>
          <div className="text-right">
            <span className="text-text-secondary text-xs uppercase tracking-widest">Active Site Shifts</span>
            <div className="text-2xl font-bold font-heading text-text-primary">{shifts.length}</div>
          </div>
        </div>
      </div>

      {/* Shifts List */}
      <div className="grid grid-cols-1 gap-4">
        {shifts.length > 0 ? (
          shifts.map((shift) => (
            <Link 
              key={shift._id}
              href={`/shifts/${deploymentId}/${shift._id}`}
              className="glass-card p-6 flex justify-between items-center transition-all duration-300 hover:bg-white-3 hover:translate-x-2 no-underline group"
            >
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-blue-10 text-blue-accent rounded-xl flex items-center justify-center font-bold text-xl">
                  {shift.shiftType[0]}
                </div>
                <div>
                  <h3 className="text-text-primary font-semibold group-hover:text-accent-amber transition-colors">
                    {shift.shiftType} Shift
                  </h3>
                  <p className="text-text-muted text-xs mt-1 italic uppercase tracking-wider">
                    {shift.fromDate} to {shift.toDate}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-10 text-right">
                <div className="flex flex-col">
                  <span className="text-text-secondary text-[0.7rem] uppercase">Client Pay</span>
                  <span className="text-text-primary font-medium">
                    ${shift.clientPayAmount}/{shift.payMode.toLowerCase()}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-text-secondary text-[0.65rem] uppercase">Company Assign</span>
                  <span className="text-accent-amber font-bold">
                    ${shift.companyPayAmount}/{shift.payMode.toLowerCase()}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-text-secondary text-[0.7rem] uppercase">Team Size</span>
                  <span className="text-text-primary font-bold text-lg text-center">
                    {shift.employees.length}
                  </span>
                </div>
                <div className="w-8 h-8 rounded-full bg-white-5 flex items-center justify-center text-text-muted group-hover:bg-accent-amber group-hover:text-black transition-all">
                  →
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="glass-card p-12 flex flex-col items-center justify-center bg-transparent border-dashed">
            <p className="text-text-muted italic mb-4">No shifts assigned to this deployment yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
