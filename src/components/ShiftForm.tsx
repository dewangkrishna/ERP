"use client";

import { useState } from "react";

interface ShiftFormProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

const MOCK_EMPLOYEES = [
  { id: "BF-L-001", name: "Robert Miller", role: "Master Mason" },
  { id: "BF-L-002", name: "Samuel Chen", role: "Electrician" },
  { id: "BF-L-003", name: "David Goggins", role: "General Labor" },
  { id: "BF-L-004", name: "Maria Garcia", role: "Safety Inspector" },
  { id: "BF-L-005", name: "Alex Thompson", role: "Carpenter" },
  { id: "BF-L-006", name: "James Wilson", role: "Plumber" },
];

const ShiftForm = ({ onSubmit, onCancel }: ShiftFormProps) => {
  const [formData, setFormData] = useState({
    shiftType: "Morning",
    payMode: "Hour",
    clientPayAmount: "",
    companyPayAmount: "",
    fromDate: "",
    toDate: "",
    selectedEmployees: [] as string[],
  });

  const handleToggleEmployee = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedEmployees: prev.selectedEmployees.includes(id)
        ? prev.selectedEmployees.filter((empId) => empId !== id)
        : [...prev.selectedEmployees, id],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.selectedEmployees.length === 0) {
      alert("Please select at least one employee.");
      return;
    }
    onSubmit(formData);
  };

  const inputClass =
    "px-3 py-3 bg-white-5 border border-white-10 rounded-lg text-white outline-none transition-colors duration-200 focus:border-accent-amber";
  const labelClass = "text-sm font-medium text-text-muted";

  return (
    <form className="flex flex-col gap-6 p-2" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="shiftType" className={labelClass}>Shift Type</label>
          <select
            id="shiftType"
            value={formData.shiftType}
            onChange={(e) => setFormData({ ...formData, shiftType: e.target.value })}
            className={inputClass}
          >
            <option value="Morning">Morning</option>
            <option value="Day">Day</option>
            <option value="Night">Night</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="payMode" className={labelClass}>Payment Mode</label>
          <select
            id="payMode"
            value={formData.payMode}
            onChange={(e) => setFormData({ ...formData, payMode: e.target.value })}
            className={inputClass}
          >
            <option value="Hour">By Hour</option>
            <option value="Day">By Day</option>
          </select>
        </div>
      </div>

      {/* Date Range */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="fromDate" className={labelClass}>From Date</label>
          <input
            type="date"
            id="fromDate"
            value={formData.fromDate}
            onChange={(e) => setFormData({ ...formData, fromDate: e.target.value, toDate: formData.toDate && formData.toDate < e.target.value ? "" : formData.toDate })}
            required
            className={`${inputClass} [color-scheme:dark]`}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="toDate" className={labelClass}>To Date</label>
          <input
            type="date"
            id="toDate"
            value={formData.toDate}
            min={formData.fromDate || undefined}
            onChange={(e) => setFormData({ ...formData, toDate: e.target.value })}
            required
            className={`${inputClass} [color-scheme:dark]`}
          />
        </div>
      </div>

      {/* Payments */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="clientPayAmount" className={labelClass}>Client Payment ($)</label>
          <input
            type="number"
            id="clientPayAmount"
            value={formData.clientPayAmount}
            onChange={(e) => setFormData({ ...formData, clientPayAmount: e.target.value })}
            placeholder="e.g. 150"
            required
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="companyPayAmount" className={labelClass}>Company Assigned ($)</label>
          <input
            type="number"
            id="companyPayAmount"
            value={formData.companyPayAmount}
            onChange={(e) => setFormData({ ...formData, companyPayAmount: e.target.value })}
            placeholder="e.g. 120"
            required
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className={labelClass}>Select Employees</label>
        <div className="flex flex-col gap-2 max-h-[200px] overflow-y-auto p-2 bg-black-20 rounded-lg border border-[rgba(255,255,255,0.05)]">
          {MOCK_EMPLOYEES.map((emp) => (
            <label
              key={emp.id}
              className="flex items-center gap-3 px-2 py-2 cursor-pointer rounded transition-colors duration-200 hover:bg-white-5"
            >
              <input
                type="checkbox"
                checked={formData.selectedEmployees.includes(emp.id)}
                onChange={() => handleToggleEmployee(emp.id)}
                className="cursor-pointer"
              />
              <span className="text-text-primary text-sm">
                {emp.name} ({emp.role})
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 bg-transparent border border-white-10 text-white rounded-lg cursor-pointer transition-colors duration-200 hover:bg-white-5"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-3 bg-primary-gradient border-none text-white rounded-lg cursor-pointer font-semibold shadow-blue-glow transition-transform duration-200 hover:-translate-y-0.5"
        >
          Assign Shift
        </button>
      </div>
    </form>
  );
};

export default ShiftForm;
