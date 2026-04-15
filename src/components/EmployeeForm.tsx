"use client";

import { useState } from "react";
import SearchableSelect from "./SearchableSelect";

interface EmployeeFormProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
  availableRoles: string[];
  onAddRole: (role: string) => void;
}

const EmployeeForm = ({ onSubmit, onCancel, availableRoles, onAddRole }: EmployeeFormProps) => {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    skill: "Expert",
    phone: "",
    status: "Active",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRoleChange = (role: string) => {
    setFormData((prev) => ({ ...prev, role }));
  };

  const handleCreateRole = (newRole: string) => {
    onAddRole(newRole);
    setFormData((prev) => ({ ...prev, role: newRole }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.role) return;
    onSubmit({
      ...formData,
      id: `BF-L-${Math.floor(Math.random() * 1000).toString().padStart(3, "0")}`,
    });
  };

  const inputClass =
    "bg-glass-bg border border-border-color rounded-[10px] px-4 py-[0.8rem] text-text-primary text-[0.95rem] transition-all duration-300 outline-none focus:border-accent-amber focus:bg-white-5 focus:shadow-amber-focus";

  const selectClass =
    "bg-glass-bg border border-border-color rounded-[10px] px-4 py-[0.8rem] pr-10 text-text-primary text-[0.95rem] transition-all duration-300 outline-none focus:border-accent-amber focus:bg-white-5 focus:shadow-amber-focus appearance-none bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%239ca3af'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E\")] bg-no-repeat bg-[right_1rem_center] bg-[length:1.25rem]";

  const labelClass = "text-sm font-medium text-text-secondary";

  return (
    <form className="flex flex-col gap-6 p-2" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <label className={labelClass}>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="e.g. John Doe"
          className={inputClass}
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className={labelClass}>Designation / Role</label>
        <SearchableSelect
          options={availableRoles}
          value={formData.role}
          onChange={handleRoleChange}
          onCreate={handleCreateRole}
          placeholder="Search or create a role..."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label className={labelClass}>Skill Level</label>
          <select name="skill" className={selectClass} value={formData.skill} onChange={handleChange}>
            <option value="Expert">Expert</option>
            <option value="Senior">Senior</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Junior">Junior</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className={labelClass}>Status</label>
          <select name="status" className={selectClass} value={formData.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="In-Review">In-Review</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className={labelClass}>Contact Number</label>
        <input
          type="tel"
          name="phone"
          placeholder="+1 555-0000"
          className={inputClass}
          value={formData.phone}
          onChange={handleChange}
        />
      </div>

      <div className="flex justify-end gap-4 mt-4">
        <button
          type="button"
          onClick={onCancel}
          className="bg-transparent text-text-secondary border border-border-color px-8 py-[0.8rem] rounded-[10px] font-semibold cursor-pointer transition-all duration-300 hover:bg-white-5 hover:text-text-primary"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="bg-accent-amber text-black border-none px-8 py-[0.8rem] rounded-[10px] font-bold cursor-pointer transition-all duration-300 hover:bg-accent-amber-hover hover:-translate-y-0.5 hover:shadow-amber-glow"
        >
          Add Employee
        </button>
      </div>
    </form>
  );
};

export default EmployeeForm;
