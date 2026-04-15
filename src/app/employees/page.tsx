"use client";

import { useState, useEffect } from "react";
import DataTable from "@/components/DataTable";
import Modal from "@/components/Modal";
import EmployeeForm from "@/components/EmployeeForm";

const INITIAL_ROLES = ["Master Mason", "Electrician", "General Labor", "Safety Inspector", "Carpenter", "Plumber"];

const skillBadgeClass: Record<string, string> = {
  expert: "text-purple-accent bg-purple-10",
  senior: "text-yellow-accent bg-yellow-10",
  intermediate: "text-teal-accent bg-teal-10",
  junior: "text-slate-accent bg-slate-10",
};

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [roles, setRoles] = useState(INITIAL_ROLES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fetchEmployees = async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/employees');
      const data = await res.json();
      setEmployees(data);
    } catch (error) {
      console.error("Failed to fetch employees:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const columns = [
    {
      header: "Employee",
      accessor: "name",
      render: (row: any) => (
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-white-5 border border-border-color rounded-lg flex items-center justify-center font-bold text-accent-amber">
            {row.name[0]}
          </div>
          <div>
            <div className="font-semibold text-text-primary">{row.name}</div>
            <div className="text-xs text-text-secondary">{row.id}</div>
          </div>
        </div>
      ),
    },
    { header: "Designation", accessor: "role" },
    {
      header: "Skill Level",
      accessor: "skill",
      render: (row: any) => (
        <span className={`text-xs font-semibold px-2 py-1 rounded ${skillBadgeClass[row.skill.toLowerCase()] ?? ""}`}>
          {row.skill}
        </span>
      ),
    },
    { header: "Contact", accessor: "phone" },
    {
      header: "Status",
      accessor: "status",
      render: (row: any) => (
        <span className={`status-badge status-${row.status.toLowerCase().replace("-", "-")}`}>
          {row.status}
        </span>
      ),
    },
    {
      header: "Actions",
      accessor: "actions",
      render: () => (
        <button className="bg-transparent border border-border-color text-text-secondary px-3 py-1.5 rounded-md text-xs cursor-pointer transition-all duration-200 hover:border-accent-amber hover:text-accent-amber">
          Edit
        </button>
      ),
    },
  ];

  const handleAddEmployee = async (newEmployee: any) => {
    try {
      const res = await fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEmployee)
      });
      if (res.ok) {
        fetchEmployees();
        setIsModalOpen(false);
      }
    } catch (error) {
      console.error("Failed to add employee:", error);
    }
  };

  const handleAddRole = (newRole: string) => {
    setRoles((prev) => [...prev, newRole]);
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div>
          <h1 className="gradient-text text-3xl font-bold">Employee Directory</h1>
          <p className="text-text-secondary text-sm mt-1">Manage your labor force and administrative staff</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-white-5 text-text-primary border border-border-color px-5 py-3 rounded-lg font-semibold cursor-pointer transition-all duration-200 hover:bg-white-8">
            Export CSV
          </button>
          <button
            className="bg-accent-amber text-black border-none px-5 py-3 rounded-lg font-semibold cursor-pointer transition-all duration-200 hover:bg-accent-amber-hover"
            onClick={() => setIsModalOpen(true)}
          >
            Add Employee
          </button>
        </div>
      </header>

      {/* Filters */}
      <div className="flex gap-4 items-center">
        <input
          type="text"
          placeholder="Search by name, ID or role..."
          className="flex-1 bg-glass-bg border border-border-color rounded-lg px-4 py-3 text-text-primary text-sm outline-none"
        />
        <select className="bg-glass-bg border border-border-color rounded-lg px-4 py-3 text-text-primary text-sm outline-none">
          <option>All Skills</option>
          <option>Expert</option>
          <option>Senior</option>
          <option>Junior</option>
        </select>
        <select className="bg-glass-bg border border-border-color rounded-lg px-4 py-3 text-text-primary text-sm outline-none">
          <option>All Status</option>
          <option>Active</option>
          <option>Pending</option>
        </select>
      </div>

      <DataTable columns={columns} data={employees} />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Employee">
        <EmployeeForm
          onSubmit={handleAddEmployee}
          onCancel={() => setIsModalOpen(false)}
          availableRoles={roles}
          onAddRole={handleAddRole}
        />
      </Modal>
    </div>
  );
}
