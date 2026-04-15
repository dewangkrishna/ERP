"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import Modal from "@/components/Modal";
import AttendanceCalendarModal from "@/components/AttendanceCalendarModal";
import { mockStore, Deployment, Shift, MOCK_EMPLOYEES } from "@/lib/mockData";

export default function ShiftEmployeesPage() {
  const router = useRouter();
  const params = useParams();
  const deploymentId = params?.deploymentId as string;
  const shiftId = params?.shiftId as string;

  const [deployment, setDeployment] = useState<any | null>(null);
  const [shift, setShift] = useState<any | null>(null);
  const [allEmployees, setAllEmployees] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmp, setSelectedEmp] = useState<{ id: string; name: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!deploymentId || !shiftId) return;
      try {
        setIsLoading(true);
        const [dRes, sRes, eRes] = await Promise.all([
          fetch('/api/deployments'),
          fetch(`/api/shifts`),
          fetch('/api/employees')
        ]);
        
        const dData = await dRes.json();
        const sData = await sRes.json();
        const eData = await eRes.json();
        
        const currentD = Array.isArray(dData) ? dData.find((d: any) => d._id === deploymentId) : null;
        const currentS = Array.isArray(sData) ? sData.find((s: any) => s._id === shiftId) : null;
        
        setDeployment(currentD);
        setShift(currentS);
        setAllEmployees(eData);
      } catch (error) {
        console.error("Failed to fetch shift details:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [deploymentId, shiftId]);

  if (!deployment || !shift) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <h2 className="text-xl text-text-primary mb-4 text-center font-heading">Shift not found</h2>
        <button 
          onClick={() => router.push(`/shifts/${deploymentId}`)}
          className="bg-accent-amber text-black px-6 py-3 rounded-lg font-bold"
        >
          Back to Shifts
        </button>
      </div>
    );
  }

  const shiftEmployees = allEmployees.filter(emp => shift.employees.includes(emp.id));

  const handleOpenCalendar = (emp: { id: string; name: string }) => {
    setSelectedEmp(emp);
    setIsModalOpen(true);
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Breadcrumb & Header */}
      <div className="flex flex-col gap-4">
        <Link 
          href={`/shifts/${deploymentId}`} 
          className="text-accent-amber text-sm font-semibold flex items-center gap-2 no-underline hover:underline"
        >
          ← Back to Deployment Shifts
        </Link>
        <div className="flex justify-between items-end">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="gradient-text text-3xl font-bold">{shift.shiftType} Shift</h1>
              <span className="bg-blue-10 text-blue-accent px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-blue-20">{deployment.site}</span>
            </div>
            <p className="text-text-secondary text-sm mt-1">
              Active Period: <span className="text-text-primary font-medium">{shift.fromDate}</span> to <span className="text-text-primary font-medium">{shift.toDate}</span>
            </p>
          </div>
          <div className="text-right">
            <span className="text-text-secondary text-xs uppercase tracking-widest">Marked Labor</span>
            <div className="text-2xl font-bold font-heading text-accent-amber">{shiftEmployees.length} Workers</div>
          </div>
        </div>
      </div>

      {/* Employees Table */}
      <div className="glass-card p-6 overflow-hidden">
        <h2 className="text-xl font-heading mb-6 text-text-primary">Shift Employee Roster</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-white-10 text-left">
                <th className="px-6 py-4 text-xs text-text-secondary uppercase tracking-[0.1em] font-bold">Laborer Name</th>
                <th className="px-6 py-4 text-xs text-text-secondary uppercase tracking-[0.1em] font-bold">Unique ID</th>
                <th className="px-6 py-4 text-xs text-text-secondary uppercase tracking-[0.1em] font-bold">Designation</th>
                <th className="px-6 py-4 text-center text-xs text-text-secondary uppercase tracking-[0.1em] font-bold">Action</th>
              </tr>
            </thead>
            <tbody>
              {shiftEmployees.map((emp) => (
                <tr 
                  key={emp.id}
                  onClick={() => handleOpenCalendar(emp)}
                   className="border-b border-white-5 transition-all duration-200 hover:bg-white-5 cursor-pointer group"
                >
                  <td className="px-6 py-5 font-semibold text-text-primary group-hover:text-accent-amber transition-colors">
                    {emp.name}
                  </td>
                  <td className="px-6 py-5 text-sm text-text-muted font-mono">{emp.id}</td>
                  <td className="px-6 py-5 text-sm">
                    <span className="bg-white-5 px-3 py-1 rounded text-text-secondary text-xs font-medium border border-white-10">
                      {emp.role}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <button className="bg-accent-amber text-black w-32 h-9 rounded-lg text-xs font-bold uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-lg group-hover:shadow-amber-glow">
                      Attendance
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Attendance Calendar"
      >
        {selectedEmp && shift && (
          <AttendanceCalendarModal
            shiftId={shift._id}
            empId={selectedEmp.id}
            empName={selectedEmp.name}
            fromDate={shift.fromDate}
            toDate={shift.toDate}
            onClose={() => setIsModalOpen(false)}
          />
        )}
      </Modal>
    </div>
  );
}
